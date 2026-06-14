const router = require('express').Router();
const fetch = require('node-fetch');
const { execSync } = require('child_process');
const { v4: uuidv4 } = require('uuid');
const authenticate = require('../middleware/authenticate');
const db = require('../db/database');

let sfCache = { token: null, instanceUrl: null, expiry: 0 };

// Primary: use SFDX CLI session (already authenticated in this project)
function getSFDXSession() {
  try {
    const raw = execSync('/usr/local/lib/sf/bin/sf org display --target-org Dev --json 2>/dev/null', {
      encoding: 'utf8',
      timeout: 10000,
    });
    const result = JSON.parse(raw);
    if (result.status === 0 && result.result.accessToken) {
      return {
        token: result.result.accessToken,
        instanceUrl: result.result.instanceUrl.replace(/\/$/, ''),
      };
    }
  } catch {
    // fall through to OAuth
  }
  return null;
}

// Fallback: username-password OAuth flow
async function getOAuthToken() {
  if (sfCache.token && Date.now() < sfCache.expiry) return sfCache;

  const params = new URLSearchParams({
    grant_type: 'password',
    client_id: process.env.SF_CLIENT_ID,
    client_secret: process.env.SF_CLIENT_SECRET,
    username: process.env.SF_USERNAME,
    password: process.env.SF_PASSWORD + (process.env.SF_SECURITY_TOKEN || ''),
  });

  const resp = await fetch(`${process.env.SF_LOGIN_URL}/services/oauth2/token`, {
    method: 'POST',
    body: params,
  });

  if (!resp.ok) {
    const err = await resp.json();
    throw new Error(`Salesforce auth failed: ${err.error_description || err.error}`);
  }

  const data = await resp.json();
  sfCache = {
    token: data.access_token,
    instanceUrl: data.instance_url.replace(/\/$/, ''),
    expiry: Date.now() + 55 * 60 * 1000,
  };
  return sfCache;
}

async function getSalesforceToken() {
  const sfdx = getSFDXSession();
  if (sfdx) return sfdx;
  return getOAuthToken();
}

async function createSalesforceLead(leadData) {
  const { token, instanceUrl } = await getSalesforceToken();

  const resp = await fetch(`${instanceUrl}/services/data/v59.0/sobjects/Lead`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      // Allow saving even when a duplicate contact/lead exists in the org
      'Sforce-Duplicate-Rule-Header': 'allowSave=true',
    },
    body: JSON.stringify(leadData),
  });

  if (!resp.ok) {
    const err = await resp.json();
    throw new Error(`Lead creation failed: ${JSON.stringify(err)}`);
  }

  return resp.json();
}

async function getLeadsByEmail(email) {
  const { token, instanceUrl } = await getSalesforceToken();
  const query = encodeURIComponent(
    `SELECT Id, FirstName, LastName, Company, Status, CreatedDate, Description FROM Lead WHERE Email = '${email}' ORDER BY CreatedDate DESC LIMIT 20`
  );

  const resp = await fetch(`${instanceUrl}/services/data/v59.0/query?q=${query}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!resp.ok) {
    const err = await resp.json();
    throw new Error(`Lead query failed: ${JSON.stringify(err)}`);
  }

  const data = await resp.json();
  return data.records || [];
}

// POST /api/salesforce/lead — create a lead (requires auth)
router.post('/lead', authenticate, async (req, res) => {
  try {
    const user = db.users.findById(req.user.id);
    const {
      products,
      message,
      annualRevenue,
      numberOfEmployees,
      title,
    } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ error: 'At least one product must be selected' });
    }

    const leadPayload = {
      FirstName: user.firstName,
      LastName: user.lastName,
      Company: user.company || `${user.firstName} ${user.lastName}`,
      Email: user.email,
      Phone: user.phone || '',
      Title: title || '',
      LeadSource: 'Web',
      Status: 'Open - Not Contacted',
      Description: `Products of Interest: ${products.join(', ')}${message ? `\n\nCustomer Message: ${message}` : ''}`,
      ...(annualRevenue && { AnnualRevenue: parseFloat(annualRevenue) }),
      ...(numberOfEmployees && { NumberOfEmployees: parseInt(numberOfEmployees) }),
    };

    let sfLeadId = null;
    let sfError = null;

    // Attempt Salesforce — fall back gracefully if credentials not configured
    try {
      const sfResult = await createSalesforceLead(leadPayload);
      sfLeadId = sfResult.id;
    } catch (err) {
      sfError = err.message;
      console.warn('Salesforce lead creation skipped:', err.message);
    }

    // Always save locally so the customer can see their enquiry history
    const order = db.orders.create({
      id: uuidv4(),
      userId: user.id,
      products,
      message: message || '',
      title: title || '',
      annualRevenue: annualRevenue || '',
      numberOfEmployees: numberOfEmployees || '',
      status: sfLeadId ? 'Submitted to Salesforce' : 'Enquiry Received',
      salesforceLeadId: sfLeadId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    res.status(201).json({
      order,
      salesforceLeadId: sfLeadId,
      warning: sfError ? `Note: ${sfError}` : undefined,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Enquiry submission failed' });
  }
});

// GET /api/salesforce/leads — get Salesforce leads for logged-in user
router.get('/leads', authenticate, async (req, res) => {
  try {
    const user = db.users.findById(req.user.id);
    const leads = await getLeadsByEmail(user.email);
    res.json({ leads });
  } catch (err) {
    console.warn('SF leads fetch failed:', err.message);
    res.json({ leads: [], warning: err.message });
  }
});

module.exports = router;

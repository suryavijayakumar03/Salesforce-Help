const router = require('express').Router();
const authenticate = require('../middleware/authenticate');
const db = require('../db/database');

// GET /api/customer/orders
router.get('/orders', authenticate, (req, res) => {
  const orders = db.orders.findByUserId(req.user.id);
  res.json({ orders: orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) });
});

// GET /api/customer/bank
router.get('/bank', authenticate, (req, res) => {
  const bank = db.bank.findByUserId(req.user.id);
  res.json({ bank: bank || null });
});

// POST /api/customer/bank
router.post('/bank', authenticate, (req, res) => {
  try {
    const { bankName, accountNumber, routingNumber, accountType, accountHolder } = req.body;

    if (!bankName || !accountNumber || !routingNumber || !accountType || !accountHolder) {
      return res.status(400).json({ error: 'All bank fields are required' });
    }

    // Store only last 4 digits for display security
    const maskedAccount = '*'.repeat(Math.max(0, accountNumber.length - 4)) + accountNumber.slice(-4);
    const maskedRouting = '*'.repeat(Math.max(0, routingNumber.length - 4)) + routingNumber.slice(-4);

    const bank = db.bank.upsert(req.user.id, {
      bankName: bankName.trim(),
      accountNumber: maskedAccount,
      routingNumber: maskedRouting,
      accountType,
      accountHolder: accountHolder.trim(),
    });

    res.status(201).json({ bank });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save bank information' });
  }
});

module.exports = router;

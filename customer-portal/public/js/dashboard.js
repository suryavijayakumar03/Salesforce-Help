/* ── Dashboard page logic ────────────────────────────────────────────────── */

const PRODUCTS_MAP = {
  p1: { name: 'Enterprise CRM Suite',    icon: '🏢' },
  p2: { name: 'Cloud Infrastructure',    icon: '☁️' },
  p3: { name: 'Analytics Dashboard',     icon: '📊' },
  p4: { name: 'Security & Compliance',   icon: '🔒' },
  p5: { name: 'Mobile App Platform',     icon: '📱' },
  p6: { name: 'AI Automation Engine',    icon: '🤖' },
  p7: { name: 'Customer Support Hub',    icon: '💬' },
  p8: { name: 'Data Warehouse',          icon: '🗄️' },
  p9: { name: 'DevOps Platform',         icon: '⚙️' },
};

let currentUser = null;
let ordersData   = [];

document.addEventListener('DOMContentLoaded', async () => {
  if (!auth.requireAuth()) return;

  currentUser = auth.getUser();
  renderSidebarUser();

  // Tab routing
  const urlTab = new URLSearchParams(window.location.search).get('tab') || 'overview';
  switchTab(urlTab);

  document.querySelectorAll('.sidebar-nav a[data-tab]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab(a.dataset.tab);
    });
  });

  await loadAll();
});

function renderSidebarUser() {
  if (!currentUser) return;
  const initials = (currentUser.firstName[0] + currentUser.lastName[0]).toUpperCase();
  document.querySelectorAll('.sidebar-avatar').forEach(el => el.textContent = initials);
  document.querySelectorAll('.sidebar-name').forEach(el => el.textContent = `${currentUser.firstName} ${currentUser.lastName}`);
  document.querySelectorAll('.sidebar-email').forEach(el => el.textContent = currentUser.email);
}

function switchTab(tab) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.sidebar-nav a[data-tab]').forEach(a => a.classList.remove('active'));

  const panel = document.getElementById(`tab-${tab}`);
  if (panel) panel.classList.remove('hidden');
  const link = document.querySelector(`.sidebar-nav a[data-tab="${tab}"]`);
  if (link) link.classList.add('active');

  // Lazy init
  if (tab === 'enquire') initEnquireTab();
  if (tab === 'profile') initProfileTab();
  if (tab === 'bank')    initBankTab();
  if (tab === 'password') initPasswordTab();
}

async function loadAll() {
  await Promise.allSettled([loadOrders(), loadStats()]);
}

/* ── Orders ── */
async function loadOrders() {
  try {
    const data = await apiFetch('/customer/orders');
    ordersData = data.orders || [];
    renderOrders();
  } catch (err) {
    console.error('Orders load error:', err);
  }
}

function renderOrders() {
  const tbody = document.getElementById('ordersBody');
  const empty = document.getElementById('ordersEmpty');
  if (!tbody) return;

  if (ordersData.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }
  if (empty) empty.classList.add('hidden');

  tbody.innerHTML = ordersData.map(o => {
    const productNames = (o.products || []).map(id => {
      const p = PRODUCTS_MAP[id];
      return p ? `${p.icon} ${p.name}` : id;
    }).join(', ');

    const statusClass = o.status.includes('Salesforce') ? 'badge-green' : 'badge-blue';
    const sfBadge = o.salesforceLeadId
      ? `<span class="badge badge-green" title="Lead ID: ${o.salesforceLeadId}">● SF</span>`
      : '';

    return `<tr>
      <td>${formatDate(o.createdAt)}</td>
      <td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${productNames}">${productNames}</td>
      <td><span class="badge ${statusClass}">${o.status}</span> ${sfBadge}</td>
      <td style="max-width:180px;color:var(--c-gray-500);font-size:.8rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${o.message || '—'}</td>
    </tr>`;
  }).join('');
}

function loadStats() {
  const el = (id) => document.getElementById(id);
  if (el('statOrders'))  el('statOrders').textContent  = ordersData.length || '0';
  if (el('statPending')) el('statPending').textContent = ordersData.filter(o => !o.salesforceLeadId).length || '0';
  if (el('statSF'))      el('statSF').textContent      = ordersData.filter(o => !!o.salesforceLeadId).length || '0';
  if (el('statUser'))    el('statUser').textContent    = currentUser ? `${currentUser.firstName} ${currentUser.lastName}` : '—';
}

/* ── Enquiry tab ── */
function initEnquireTab() {
  const form = document.getElementById('enquiryForm');
  if (!form || form._inited) return;
  form._inited = true;

  // Load pre-selected products from products page
  const selected = JSON.parse(sessionStorage.getItem('cp_selected') || '[]');
  renderEnquiryProducts(selected);

  const btn = form.querySelector('[type=submit]');
  initBtn(btn);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const selected = getEnquirySelected();
    if (selected.length === 0) { toasts.error('Please select at least one product.'); return; }

    setLoading(btn, true, 'Submitting enquiry...');
    try {
      const body = {
        products: selected,
        message:  form.message.value.trim(),
        title:    form.title?.value?.trim() || '',
        annualRevenue:    form.annualRevenue?.value    || '',
        numberOfEmployees: form.numberOfEmployees?.value || '',
      };
      const data = await apiFetch('/salesforce/lead', { method: 'POST', body });
      toasts.success('Enquiry submitted! We will get in touch shortly.');
      sessionStorage.removeItem('cp_selected');
      form.reset();
      renderEnquiryProducts([]);
      ordersData.unshift(data.order);
      renderOrders();
      loadStats();
      if (data.warning) toasts.info(data.warning);
    } catch (err) {
      toasts.error(err.message);
    } finally {
      setLoading(btn, false);
    }
  });
}

function renderEnquiryProducts(preSelected) {
  const grid = document.getElementById('enquiryProductGrid');
  if (!grid) return;

  const PRODUCTS = Object.entries(PRODUCTS_MAP);
  grid.innerHTML = PRODUCTS.map(([id, p]) => {
    const sel = preSelected.includes(id);
    return `<label class="product-checkbox ${sel ? 'checked' : ''}" data-id="${id}">
      <input type="checkbox" name="product_${id}" value="${id}" ${sel ? 'checked' : ''} style="display:none">
      <span class="check-icon">${sel ? '✓' : ''}</span>
      <span>${p.icon} ${p.name}</span>
    </label>`;
  }).join('');

  grid.querySelectorAll('.product-checkbox').forEach(label => {
    label.addEventListener('click', () => {
      const cb = label.querySelector('input[type=checkbox]');
      cb.checked = !cb.checked;
      label.classList.toggle('checked', cb.checked);
      label.querySelector('.check-icon').textContent = cb.checked ? '✓' : '';
    });
  });
}

function getEnquirySelected() {
  return Array.from(document.querySelectorAll('#enquiryProductGrid input[type=checkbox]:checked')).map(cb => cb.value);
}

/* ── Profile tab ── */
function initProfileTab() {
  const form = document.getElementById('profileForm');
  if (!form || form._inited) return;
  form._inited = true;

  // Pre-fill
  form.firstName.value = currentUser.firstName || '';
  form.lastName.value  = currentUser.lastName  || '';
  form.email.value     = currentUser.email      || '';
  form.company.value   = currentUser.company    || '';
  form.phone.value     = currentUser.phone      || '';

  const btn = form.querySelector('[type=submit]');
  initBtn(btn);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setLoading(btn, true, 'Saving...');
    try {
      const data = await apiFetch('/auth/profile', {
        method: 'PUT',
        body: {
          firstName: form.firstName.value.trim(),
          lastName:  form.lastName.value.trim(),
          company:   form.company.value.trim(),
          phone:     form.phone.value.trim(),
        },
      });
      currentUser = data.user;
      auth.setSession(auth.getToken(), data.user);
      renderSidebarUser();
      toasts.success('Profile updated successfully!');
    } catch (err) {
      toasts.error(err.message);
    } finally {
      setLoading(btn, false);
    }
  });
}

/* ── Bank tab ── */
function initBankTab() {
  const form    = document.getElementById('bankForm');
  const display = document.getElementById('bankDisplay');
  const editBtn = document.getElementById('bankEditBtn');
  if (!form || form._inited) return;
  form._inited = true;

  loadBankInfo(form, display, editBtn);

  if (editBtn) editBtn.addEventListener('click', () => {
    display.classList.add('hidden');
    form.classList.remove('hidden');
  });

  const btn = form.querySelector('[type=submit]');
  initBtn(btn);
  const cancelBtn = form.querySelector('[data-cancel]');
  if (cancelBtn) cancelBtn.addEventListener('click', () => {
    form.classList.add('hidden');
    display.classList.remove('hidden');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setLoading(btn, true, 'Saving...');
    try {
      const data = await apiFetch('/customer/bank', {
        method: 'POST',
        body: {
          bankName:      form.bankName.value.trim(),
          accountNumber: form.accountNumber.value.trim(),
          routingNumber: form.routingNumber.value.trim(),
          accountType:   form.accountType.value,
          accountHolder: form.accountHolder.value.trim(),
        },
      });
      toasts.success('Bank information saved!');
      showBankDisplay(data.bank, display, form);
    } catch (err) {
      toasts.error(err.message);
    } finally {
      setLoading(btn, false);
    }
  });
}

async function loadBankInfo(form, display, editBtn) {
  try {
    const data = await apiFetch('/customer/bank');
    if (data.bank) {
      showBankDisplay(data.bank, display, form);
      if (editBtn) editBtn.classList.remove('hidden');
    } else {
      display.classList.add('hidden');
      form.classList.remove('hidden');
    }
  } catch {
    display.classList.add('hidden');
    form.classList.remove('hidden');
  }
}

function showBankDisplay(bank, display, form) {
  form.classList.add('hidden');
  display.classList.remove('hidden');
  display.innerHTML = `
    <div class="bank-info-grid">
      <div class="bank-info-row"><span>Bank Name</span><strong>${bank.bankName}</strong></div>
      <div class="bank-info-row"><span>Account Holder</span><strong>${bank.accountHolder}</strong></div>
      <div class="bank-info-row"><span>Account Number</span><strong>${bank.accountNumber}</strong></div>
      <div class="bank-info-row"><span>Routing Number</span><strong>${bank.routingNumber}</strong></div>
      <div class="bank-info-row"><span>Account Type</span><strong style="text-transform:capitalize">${bank.accountType}</strong></div>
    </div>`;
}

/* ── Password tab ── */
function initPasswordTab() {
  const form = document.getElementById('passwordForm');
  if (!form || form._inited) return;
  form._inited = true;

  const btn = form.querySelector('[type=submit]');
  initBtn(btn);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const curr = form.currentPassword.value;
    const next  = form.newPassword.value;
    const conf  = form.confirmPassword.value;

    if (next.length < 8) { toasts.error('New password must be at least 8 characters.'); return; }
    if (next !== conf)   { toasts.error('Passwords do not match.'); return; }

    setLoading(btn, true, 'Updating...');
    try {
      await apiFetch('/auth/change-password', { method: 'PUT', body: { currentPassword: curr, newPassword: next } });
      toasts.success('Password updated successfully!');
      form.reset();
    } catch (err) {
      toasts.error(err.message);
    } finally {
      setLoading(btn, false);
    }
  });
}

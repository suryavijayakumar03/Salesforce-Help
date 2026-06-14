/* ── Products page ───────────────────────────────────────────────────────── */

const PRODUCTS = [
  { id: 'p1', name: 'Enterprise CRM Suite', category: 'software', price: '$999/mo', icon: '🏢', color: 'blue',
    desc: 'End-to-end customer relationship management with AI-powered insights, pipeline tracking, and automation.', features: ['AI lead scoring', 'Pipeline automation', 'Advanced analytics', '24/7 support'] },
  { id: 'p2', name: 'Cloud Infrastructure', category: 'cloud', price: '$499/mo', icon: '☁️', color: 'purple',
    desc: 'Scalable, secure cloud hosting with 99.99% uptime SLA, auto-scaling, and global CDN included.', features: ['99.99% uptime SLA', 'Auto-scaling', 'Global CDN', 'Daily backups'] },
  { id: 'p3', name: 'Analytics Dashboard', category: 'analytics', price: '$299/mo', icon: '📊', color: 'green',
    desc: 'Real-time business intelligence dashboards with customisable KPIs, forecasting, and team collaboration.', features: ['Real-time data', 'Custom KPIs', 'AI forecasting', 'Team sharing'] },
  { id: 'p4', name: 'Security & Compliance', category: 'security', price: '$399/mo', icon: '🔒', color: 'orange',
    desc: 'SOC 2 compliant security platform with threat detection, vulnerability scanning, and policy management.', features: ['SOC 2 compliant', 'Threat detection', 'Vuln scanning', 'Policy engine'] },
  { id: 'p5', name: 'Mobile App Platform', category: 'software', price: '$599/mo', icon: '📱', color: 'pink',
    desc: 'Build and deploy mobile apps with a no-code builder, push notifications, and offline-first architecture.', features: ['No-code builder', 'Push notifications', 'Offline mode', 'App Store ready'] },
  { id: 'p6', name: 'AI Automation Engine', category: 'ai', price: '$799/mo', icon: '🤖', color: 'teal',
    desc: 'Intelligent workflow automation powered by LLMs — automate documents, emails, and business processes.', features: ['LLM-powered', 'Workflow builder', 'Document AI', 'API integrations'] },
  { id: 'p7', name: 'Customer Support Hub', category: 'software', price: '$249/mo', icon: '💬', color: 'blue',
    desc: 'Omni-channel support platform with live chat, ticket management, and AI-assisted response drafts.', features: ['Omni-channel', 'Ticket system', 'AI responses', 'CSAT tracking'] },
  { id: 'p8', name: 'Data Warehouse', category: 'analytics', price: '$649/mo', icon: '🗄️', color: 'purple',
    desc: 'Centralise all your business data in a managed cloud warehouse with built-in ETL pipelines and BI connectors.', features: ['Managed ETL', 'BI connectors', 'SQL interface', 'Auto-partitioning'] },
  { id: 'p9', name: 'DevOps Platform', category: 'cloud', price: '$449/mo', icon: '⚙️', color: 'green',
    desc: 'CI/CD pipelines, container orchestration, infrastructure-as-code, and monitoring in one unified platform.', features: ['CI/CD pipelines', 'K8s managed', 'IaC support', 'Unified monitoring'] },
];

let selectedProducts = JSON.parse(sessionStorage.getItem('cp_selected') || '[]');
let activeFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  initFilters();
  initEnquiryBtn();

  // Search
  const searchInput = document.getElementById('productSearch');
  if (searchInput) searchInput.addEventListener('input', () => renderProducts(searchInput.value.trim().toLowerCase()));
});

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      const search = document.getElementById('productSearch');
      renderProducts(search ? search.value.trim().toLowerCase() : '');
    });
  });
}

function renderProducts(search = '') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = PRODUCTS.filter(p => {
    const matchFilter = activeFilter === 'all' || p.category === activeFilter;
    const matchSearch = !search || p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="table-empty" style="grid-column:1/-1"><div class="icon">🔍</div><p>No products match your search.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const sel = selectedProducts.includes(p.id);
    return `
    <div class="product-card ${sel ? 'selected' : ''}" data-id="${p.id}" onclick="toggleProduct('${p.id}')">
      <div class="select-indicator">${sel ? '✓' : ''}</div>
      <div class="product-banner ${p.color}">${p.icon}</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <ul style="list-style:none;margin-bottom:14px">
          ${p.features.map(f => `<li style="font-size:.8rem;color:var(--c-gray-500);padding:2px 0">✓ ${f}</li>`).join('')}
        </ul>
        <div class="product-footer">
          <div class="product-price">${p.price} <span>per month</span></div>
          <span class="badge badge-${p.color === 'blue' ? 'blue' : p.color === 'purple' ? 'purple' : p.color === 'green' ? 'green' : 'gray'}">
            ${p.category}
          </span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function toggleProduct(id) {
  const idx = selectedProducts.indexOf(id);
  if (idx === -1) {
    selectedProducts.push(id);
  } else {
    selectedProducts.splice(idx, 1);
  }
  sessionStorage.setItem('cp_selected', JSON.stringify(selectedProducts));
  renderProducts(document.getElementById('productSearch')?.value?.trim().toLowerCase() || '');
  renderCart();
}

function renderCart() {
  const cartEl   = document.getElementById('cartItems');
  const countEl  = document.getElementById('cartCount');
  const enquireBtn = document.getElementById('enquireBtn');
  if (!cartEl) return;

  if (countEl) countEl.textContent = selectedProducts.length;

  if (selectedProducts.length === 0) {
    cartEl.innerHTML = '<div class="cart-empty">No products selected yet.<br>Click a product card to select it.</div>';
    if (enquireBtn) enquireBtn.disabled = true;
    return;
  }

  if (enquireBtn) enquireBtn.disabled = false;
  cartEl.innerHTML = selectedProducts.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return '';
    return `<div class="cart-item">
      <span>${p.icon} ${p.name}</span>
      <button onclick="toggleProduct('${p.id}')" style="background:none;border:none;color:var(--c-danger);font-size:.9rem;cursor:pointer">✕</button>
    </div>`;
  }).join('');
}

function initEnquiryBtn() {
  const btn = document.getElementById('enquireBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (!auth.isLoggedIn()) {
      window.location.href = '/login?next=/products';
      return;
    }
    if (selectedProducts.length === 0) { toasts.error('Please select at least one product.'); return; }
    window.location.href = '/dashboard?tab=enquire';
  });
}

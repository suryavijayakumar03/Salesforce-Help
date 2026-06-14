/* ── Global utilities ──────────────────────────────────────────────────── */

const API = '/api';

// Token management
const auth = {
  getToken: () => localStorage.getItem('cp_token'),
  getUser:  () => { try { return JSON.parse(localStorage.getItem('cp_user')); } catch { return null; } },
  setSession: (token, user) => { localStorage.setItem('cp_token', token); localStorage.setItem('cp_user', JSON.stringify(user)); },
  clearSession: () => { localStorage.removeItem('cp_token'); localStorage.removeItem('cp_user'); },
  isLoggedIn: () => !!localStorage.getItem('cp_token'),
  requireAuth: () => { if (!auth.isLoggedIn()) { window.location.href = '/login?next=' + encodeURIComponent(window.location.pathname); return false; } return true; },
};

// Fetch wrapper
async function apiFetch(path, options = {}) {
  const token = auth.getToken();
  const res = await fetch(API + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

// Toast notifications
const toasts = (() => {
  let container;
  function getContainer() {
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }
  return {
    show(message, type = 'info', duration = 4000) {
      const icons = { success: '✓', error: '✕', info: 'ℹ' };
      const t = document.createElement('div');
      t.className = `toast toast-${type}`;
      t.innerHTML = `<span>${icons[type] || icons.info}</span><span>${message}</span><button class="toast-close" onclick="this.parentElement.remove()">×</button>`;
      getContainer().appendChild(t);
      setTimeout(() => t.remove(), duration);
    },
    success: (m) => toasts.show(m, 'success'),
    error:   (m) => toasts.show(m, 'error'),
    info:    (m) => toasts.show(m, 'info'),
  };
})();

// Navigation active state + scroll shadow
function initNav() {
  const nav = document.querySelector('.nav');
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
  if (nav) {
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10));
    const toggle = nav.querySelector('.nav-toggle');
    const mobile = nav.querySelector('.nav-mobile');
    if (toggle && mobile) toggle.addEventListener('click', () => mobile.classList.toggle('open'));
  }
  updateNavAuth();
}

function updateNavAuth() {
  const user = auth.getUser();
  const loginLinks  = document.querySelectorAll('[data-auth="guest"]');
  const memberLinks = document.querySelectorAll('[data-auth="member"]');
  const userNameEl  = document.querySelectorAll('[data-user-name]');

  loginLinks.forEach(el  => el.classList.toggle('hidden', !!user));
  memberLinks.forEach(el => el.classList.toggle('hidden', !user));
  userNameEl.forEach(el  => { if (user) el.textContent = user.firstName; });
}

function logout() {
  auth.clearSession();
  toasts.success('Logged out successfully');
  setTimeout(() => window.location.href = '/', 800);
}

// Set button loading state
function setLoading(btn, loading, text) {
  btn.disabled = loading;
  btn.innerHTML = loading
    ? `<span class="spinner"></span> ${text || 'Loading...'}`
    : (btn.dataset.original || btn.innerHTML);
  if (!loading && btn.dataset.original) btn.innerHTML = btn.dataset.original;
}

function initBtn(btn) { if (btn) btn.dataset.original = btn.innerHTML; }

// Format date
function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

// Format currency
function formatCurrency(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(n);
}

document.addEventListener('DOMContentLoaded', initNav);

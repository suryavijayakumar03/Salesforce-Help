/* ── Auth page logic (login + register) ──────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Redirect if already logged in
  if (auth.isLoggedIn()) {
    window.location.href = '/dashboard';
    return;
  }

  const loginForm    = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  /* ── Login ── */
  if (loginForm) {
    const submitBtn = loginForm.querySelector('[type=submit]');
    initBtn(submitBtn);

    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormErrors(loginForm);
      const email    = loginForm.email.value.trim();
      const password = loginForm.password.value;

      if (!email || !password) { showBanner(loginForm, 'Please fill in all fields.', 'error'); return; }

      setLoading(submitBtn, true, 'Signing in...');
      try {
        const data = await apiFetch('/auth/login', { method: 'POST', body: { email, password } });
        auth.setSession(data.token, data.user);
        toasts.success(`Welcome back, ${data.user.firstName}!`);
        const next = new URLSearchParams(window.location.search).get('next') || '/dashboard';
        setTimeout(() => window.location.href = next, 600);
      } catch (err) {
        showBanner(loginForm, err.message, 'error');
        setLoading(submitBtn, false);
      }
    });
  }

  /* ── Register ── */
  if (registerForm) {
    const submitBtn = registerForm.querySelector('[type=submit]');
    initBtn(submitBtn);

    // Password strength meter
    const pwdInput = registerForm.querySelector('#password');
    const meter    = document.getElementById('pwdStrength');
    if (pwdInput && meter) {
      pwdInput.addEventListener('input', () => updateStrength(pwdInput.value, meter));
    }

    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormErrors(registerForm);

      const fields = {
        firstName: registerForm.firstName.value.trim(),
        lastName:  registerForm.lastName.value.trim(),
        email:     registerForm.email.value.trim(),
        password:  registerForm.password.value,
        company:   registerForm.company?.value?.trim() || '',
        phone:     registerForm.phone?.value?.trim()   || '',
      };
      const confirm = registerForm.confirmPassword.value;

      if (!fields.firstName || !fields.lastName || !fields.email || !fields.password) {
        showBanner(registerForm, 'Please fill in all required fields.', 'error'); return;
      }
      if (fields.password.length < 8) {
        showBanner(registerForm, 'Password must be at least 8 characters.', 'error'); return;
      }
      if (fields.password !== confirm) {
        showBanner(registerForm, 'Passwords do not match.', 'error'); return;
      }

      setLoading(submitBtn, true, 'Creating account...');
      try {
        const data = await apiFetch('/auth/register', { method: 'POST', body: fields });
        auth.setSession(data.token, data.user);
        toasts.success('Account created! Welcome aboard.');
        setTimeout(() => window.location.href = '/dashboard', 700);
      } catch (err) {
        showBanner(registerForm, err.message, 'error');
        setLoading(submitBtn, false);
      }
    });
  }
});

function showBanner(form, message, type) {
  let banner = form.querySelector('.form-alert');
  if (!banner) {
    banner = document.createElement('div');
    banner.className = 'form-alert';
    form.prepend(banner);
  }
  banner.className = `alert alert-${type} form-alert`;
  banner.innerHTML = `<span class="alert-icon">${type === 'error' ? '✕' : 'ℹ'}</span><span>${message}</span>`;
}

function clearFormErrors(form) {
  form.querySelectorAll('.form-alert').forEach(el => el.remove());
  form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
}

function updateStrength(pwd, el) {
  let score = 0;
  if (pwd.length >= 8)  score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  const levels = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['', '#dc2626', '#d97706', '#2563eb', '#059669'];
  el.textContent = pwd ? `Strength: ${levels[score]}` : '';
  el.style.color = colors[score];
}

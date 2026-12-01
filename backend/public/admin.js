'use strict';

const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const toast = document.getElementById('toast');
let toastTimer;

async function api(path, options = {}) {
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) };
  const response = await fetch(path, {
    credentials: 'include',
    ...options,
    headers,
  });
  const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Request failed.');
  return data;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2800);
}

function setMessage(id, text, success = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('success', success);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char]));
}

function showDashboard() {
  loginView.hidden = true;
  dashboardView.hidden = false;
  document.getElementById('logout-button').hidden = false;
  loadDashboard().catch((error) => showToast(error.message));
}

function showLogin() {
  dashboardView.hidden = true;
  loginView.hidden = false;
  document.getElementById('logout-button').hidden = true;
}

async function loadDashboard() {
  const [userData, settings] = await Promise.all([
    api('/api/admin/users'),
    api('/api/admin/settings'),
  ]);
  renderUsers(userData.users || []);
  document.querySelector('[name="whatsappNumber"]').value = settings.whatsappNumber || '';
  document.querySelector('[name="whatsappMessage"]').value = settings.whatsappMessage || '';
}

function formatDate(value) {
  if (!value) return 'No expiry set';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'No expiry set' : date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function renderUsers(users) {
  const list = document.getElementById('users-list');
  const activeCount = users.filter((user) => user.status === 'active').length;
  document.getElementById('account-count').textContent = String(users.length);
  document.getElementById('active-count').textContent = String(activeCount);
  document.getElementById('inactive-count').textContent = String(users.length - activeCount);
  if (!users.length) {
    list.innerHTML = '<div class="empty-state">No customer accounts yet. Create the first one above.</div>';
    return;
  }
  list.innerHTML = users.map((user) => {
    const status = ['active', 'expired', 'disabled'].includes(user.status) ? user.status : 'expired';
    const nextActive = !user.isActive;
    return `
      <article class="user-row">
        <div class="user-main">
          <div class="user-avatar" aria-hidden="true">${escapeHtml(user.username.slice(0, 1).toUpperCase())}</div>
          <div class="user-info">
            <div class="user-name">${escapeHtml(user.username)}</div>
            <div class="user-meta">${escapeHtml(user.planName || 'No plan')} · Expires ${escapeHtml(formatDate(user.planExpiresAt))}</div>
            <div class="user-status ${status}">${escapeHtml(status)}</div>
          </div>
        </div>
        <div class="user-actions">
          <button class="button button-quiet button-small" type="button" data-action="renew" data-id="${escapeHtml(user.id)}">Renew plan</button>
          <button class="button button-danger button-small" type="button" data-action="expire" data-id="${escapeHtml(user.id)}">Expire now</button>
          <button class="button button-quiet button-small" type="button" data-action="${nextActive ? 'enable' : 'disable'}" data-id="${escapeHtml(user.id)}">${nextActive ? 'Enable' : 'Disable'}</button>
          <button class="button button-quiet button-small" type="button" data-action="reset" data-id="${escapeHtml(user.id)}">Reset password</button>
        </div>
      </article>
    `;
  }).join('');
}

document.getElementById('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  setMessage('login-message', 'Checking account…');
  try {
    const formData = new FormData(form);
    await api('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username: formData.get('username'), password: formData.get('password') }),
    });
    form.reset();
    showDashboard();
  } catch (error) {
    setMessage('login-message', error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById('create-user-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  setMessage('create-message', 'Creating account…');
  document.getElementById('credential-card').hidden = true;
  try {
    const formData = new FormData(form);
    const result = await api('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify({
        username: formData.get('username'),
        planName: formData.get('planName'),
        days: Number(formData.get('days')),
      }),
    });
    document.getElementById('temporary-password').textContent = result.temporaryPassword;
    document.getElementById('credential-card').hidden = false;
    form.reset();
    form.elements.planName.value = 'Monthly';
    form.elements.days.value = '30';
    setMessage('create-message', 'Account created. Copy the password now; it is shown only once.', true);
    await loadDashboard();
  } catch (error) {
    setMessage('create-message', error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById('copy-password').addEventListener('click', async () => {
  const password = document.getElementById('temporary-password').textContent;
  try {
    await navigator.clipboard.writeText(password);
    showToast('Temporary password copied.');
  } catch {
    showToast('Select and copy the temporary password.');
  }
});

document.getElementById('settings-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  setMessage('settings-message', 'Saving settings…');
  try {
    const formData = new FormData(form);
    await api('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify({
        whatsappNumber: formData.get('whatsappNumber'),
        whatsappMessage: formData.get('whatsappMessage'),
      }),
    });
    setMessage('settings-message', 'WhatsApp settings saved.', true);
  } catch (error) {
    setMessage('settings-message', error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById('users-list').addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === 'expire' && !window.confirm('Expire this plan now? The account will lose app access.')) return;
  if (action === 'disable' && !window.confirm('Disable this account and revoke its active sessions?')) return;
  const renewalDays = action === 'renew' ? window.prompt('Renew for how many days?', '30') : null;
  if (action === 'renew' && renewalDays === null) return;
  if (action === 'renew' && (!Number.isInteger(Number(renewalDays)) || Number(renewalDays) < 1 || Number(renewalDays) > 3650)) {
    showToast('Enter a renewal length from 1 to 3650 days.');
    return;
  }
  button.disabled = true;
  try {
    if (action === 'renew') {
      await api(`/api/admin/users/${encodeURIComponent(id)}/renew`, {
        method: 'POST',
        body: JSON.stringify({ days: Number(renewalDays) }),
      });
      showToast(`Plan renewed for ${Number(renewalDays)} days.`);
    } else if (action === 'expire') {
      await api(`/api/admin/users/${encodeURIComponent(id)}/expire`, { method: 'POST', body: '{}' });
      showToast('Plan expired.');
    } else if (action === 'disable' || action === 'enable') {
      await api(`/api/admin/users/${encodeURIComponent(id)}/active`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: action === 'enable' }),
      });
      showToast(action === 'enable' ? 'Account enabled.' : 'Account disabled.');
    } else if (action === 'reset') {
      if (!window.confirm('Generate a new temporary password? The current one will stop working.')) return;
      const result = await api(`/api/admin/users/${encodeURIComponent(id)}/reset-password`, {
        method: 'POST',
        body: '{}',
      });
      document.getElementById('temporary-password').textContent = result.temporaryPassword;
      document.getElementById('credential-card').hidden = false;
      showToast('New temporary password generated.');
    }
    await loadDashboard();
  } catch (error) {
    showToast(error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById('refresh-users').addEventListener('click', () => {
  loadDashboard().catch((error) => showToast(error.message));
});

document.getElementById('logout-button').addEventListener('click', async () => {
  try {
    await api('/api/admin/logout', { method: 'POST', body: '{}' });
    showLogin();
  } catch (error) {
    showToast(error.message);
  }
});

api('/api/admin/session')
  .then(showDashboard)
  .catch(showLogin);

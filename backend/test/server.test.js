'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createApp } = require('../server');
const { hashPassword } = require('../security');
const { MemoryStore } = require('./memory-store');

process.env.NODE_ENV = 'production';
process.env.PUBLIC_ORIGIN = 'https://admin.test';

async function startApp() {
  const store = new MemoryStore();
  const adminPassword = await hashPassword('admin-test-password');
  await store.createAccount({
    username: 'admin',
    role: 'admin',
    passwordSalt: adminPassword.salt,
    passwordHash: adminPassword.hash,
  });
  const customerPassword = await hashPassword('customer-test-password');
  await store.createAccount({
    username: 'customer',
    role: 'customer',
    passwordSalt: customerPassword.salt,
    passwordHash: customerPassword.hash,
    planName: 'Monthly',
    planExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });
  const app = createApp({ store, allowedOrigins: new Set(['https://net52.cc', 'https://admin.test']) });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { store, server, baseUrl: `http://127.0.0.1:${server.address().port}` };
}

async function withApp(run) {
  const instance = await startApp();
  try {
    await run(instance);
  } finally {
    await new Promise((resolve, reject) => instance.server.close((error) => error ? reject(error) : resolve()));
  }
}

function cookieFrom(response, name) {
  const raw = response.headers.get('set-cookie') || '';
  const match = raw.match(new RegExp(`(?:^|,\\s*)${name}=([^;]+)`));
  assert.ok(match, `expected ${name} cookie`);
  return `${name}=${match[1]}`;
}

test('app login persists a server session and logout revokes it', async () => {
  await withApp(async ({ baseUrl }) => {
    const adminPage = await fetch(`${baseUrl}/admin`);
    assert.equal(adminPage.status, 200);
    assert.match(await adminPage.text(), /Sign in to manage plans/);
    const adminScript = await fetch(`${baseUrl}/admin-assets/admin.js`);
    assert.equal(adminScript.status, 200);

    const login = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { Origin: 'https://net52.cc', 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'CUSTOMER', password: 'customer-test-password' }),
    });
    assert.equal(login.status, 200);
    const cookie = cookieFrom(login, 'hf_session');
    const setCookie = login.headers.get('set-cookie');
    assert.match(setCookie, /HttpOnly/i);
    assert.match(setCookie, /Secure/i);
    assert.match(setCookie, /SameSite=None/i);

    const session = await fetch(`${baseUrl}/api/auth/session`, {
      headers: { Origin: 'https://net52.cc', Cookie: cookie },
    });
    assert.equal(session.status, 200);
    assert.deepEqual((await session.json()).user.username, 'customer');

    const logout = await fetch(`${baseUrl}/api/auth/logout`, {
      method: 'POST',
      headers: { Origin: 'https://net52.cc', Cookie: cookie },
    });
    assert.equal(logout.status, 204);
    assert.doesNotMatch(logout.headers.get('set-cookie') || '', /Max-Age=2592000/i);
    const afterLogout = await fetch(`${baseUrl}/api/auth/session`, { headers: { Cookie: cookie } });
    assert.equal(afterLogout.status, 401);
  });
});

test('an expired plan is denied at login and no public sign-up route exists', async () => {
  await withApp(async ({ baseUrl, store }) => {
    const hash = await hashPassword('expired-test-password');
    await store.createAccount({
      username: 'expired-user',
      role: 'customer',
      passwordSalt: hash.salt,
      passwordHash: hash.hash,
      planName: 'Trial',
      planExpiresAt: new Date(Date.now() - 1000),
    });
    const login = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { Origin: 'https://net52.cc', 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'expired-user', password: 'expired-test-password' }),
    });
    assert.equal(login.status, 403);
    assert.equal((await login.json()).code, 'PLAN_EXPIRED');

    const signup = await fetch(`${baseUrl}/api/auth/signup`, { method: 'POST' });
    assert.equal(signup.status, 404);
  });
});

test('admin creates a customer, renews it, and can expire it immediately', async () => {
  await withApp(async ({ baseUrl }) => {
    const login = await fetch(`${baseUrl}/api/admin/login`, {
      method: 'POST',
      headers: { Origin: 'https://admin.test', 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin-test-password' }),
    });
    assert.equal(login.status, 200);
    const cookie = cookieFrom(login, 'hf_admin_session');
    assert.match(login.headers.get('set-cookie'), /SameSite=Lax/i);

    const adminOnAppLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { Origin: 'https://net52.cc', 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'admin-test-password' }),
    });
    assert.equal(adminOnAppLogin.status, 401);

    const settings = await fetch(`${baseUrl}/api/admin/settings`, {
      method: 'PUT',
      headers: { Origin: 'https://admin.test', Cookie: cookie, 'Content-Type': 'application/json' },
      body: JSON.stringify({ whatsappNumber: '+1 (555) 123-4567', whatsappMessage: 'Activate Hairflix' }),
    });
    assert.equal(settings.status, 200);
    const publicConfig = await fetch(`${baseUrl}/api/public/config`);
    assert.equal((await publicConfig.json()).activateUrl, 'https://wa.me/15551234567?text=Activate%20Hairflix');

    const create = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: { Origin: 'https://admin.test', Cookie: cookie, 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'new-customer', planName: 'Weekly', days: 7 }),
    });
    assert.equal(create.status, 201);
    const created = await create.json();
    assert.ok(created.temporaryPassword.length >= 10);
    assert.equal(created.user.username, 'new-customer');

    const appLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { Origin: 'https://net52.cc', 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'new-customer', password: created.temporaryPassword }),
    });
    assert.equal(appLogin.status, 200);

    const renew = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/renew`, {
      method: 'POST',
      headers: { Origin: 'https://admin.test', Cookie: cookie, 'Content-Type': 'application/json' },
      body: JSON.stringify({ days: 30 }),
    });
    assert.equal(renew.status, 200);
    assert.ok(new Date((await renew.json()).user.planExpiresAt).getTime() > Date.now());

    const expire = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/expire`, {
      method: 'POST',
      headers: { Origin: 'https://admin.test', Cookie: cookie },
    });
    assert.equal(expire.status, 204);
    const list = await fetch(`${baseUrl}/api/admin/users`, { headers: { Cookie: cookie } });
    assert.equal((await list.json()).users.find((user) => user.id === created.user.id).status, 'expired');
  });
});

test('state-changing requests reject an untrusted origin', async () => {
  await withApp(async ({ baseUrl }) => {
    const response = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { Origin: 'https://not-hairflix.example', 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'customer', password: 'customer-test-password' }),
    });
    assert.equal(response.status, 403);
  });
});

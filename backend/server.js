'use strict';

const path = require('node:path');
const express = require('express');
const { Pool } = require('pg');
const {
  createSessionToken,
  createTemporaryPassword,
  hashPassword,
  hashSessionToken,
  normalizeUsername,
  normalizeWhatsAppNumber,
  parseCookies,
  verifyPassword,
} = require('./security');
const { createStore } = require('./store');

const USER_COOKIE = 'hf_session';
const ADMIN_COOKIE = 'hf_admin_session';
const SESSION_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const DEFAULT_ACTIVATION_MESSAGE = 'Hi, I want to activate or renew my Hairflix plan.';
const FAILED_LOGIN_LIMIT = 8;
const FAILED_LOGIN_WINDOW_MS = 15 * 60 * 1000;
const failedLogins = new Map();

function publicOrigin() {
  const configured = process.env.PUBLIC_ORIGIN;
  if (configured) return new URL(configured).origin;
  const railwayDomain = process.env.RAILWAY_PUBLIC_DOMAIN;
  if (railwayDomain) return new URL(railwayDomain.startsWith('http') ? railwayDomain : `https://${railwayDomain}`).origin;
  return null;
}

function getAllowedOrigins() {
  const origins = new Set(
    (process.env.APP_ORIGINS || 'https://net52.cc')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean)
  );
  const ownOrigin = publicOrigin();
  if (ownOrigin) origins.add(ownOrigin);
  return origins;
}

function addSecurityHeaders(_req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'");
  next();
}

function cors(allowedOrigins) {
  return (req, res, next) => {
    const origin = req.get('Origin');
    if (origin && allowedOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Credentials', 'true');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Vary', 'Origin');
    }
    if (req.method === 'OPTIONS') {
      if (!origin || !allowedOrigins.has(origin)) return res.status(403).end();
      return res.status(204).end();
    }
    next();
  };
}

function requireTrustedOrigin(allowedOrigins) {
  return (req, res, next) => {
    if (!allowedOrigins.has(req.get('Origin') || '')) {
      return res.status(403).json({ error: 'Request origin is not allowed.' });
    }
    next();
  };
}

function isSecureDeployment() {
  return process.env.NODE_ENV === 'production' || Boolean(publicOrigin()?.startsWith('https://'));
}

function cookieOptions(sessionType) {
  return {
    httpOnly: true,
    secure: isSecureDeployment(),
    sameSite: sessionType === 'app' ? 'none' : 'lax',
    path: '/',
    maxAge: SESSION_DAYS * DAY_MS,
  };
}

function cookieName(sessionType) {
  return sessionType === 'admin' ? ADMIN_COOKIE : USER_COOKIE;
}

function publicAccount(account) {
  return {
    id: account.id,
    username: account.username,
    planName: account.planName || '',
    planExpiresAt: account.planExpiresAt ? new Date(account.planExpiresAt).toISOString() : null,
  };
}

function planIsExpired(account) {
  return !account.planExpiresAt || new Date(account.planExpiresAt).getTime() <= Date.now();
}

function failureKey(req, username) {
  return `${req.ip || 'unknown'}:${username || 'invalid'}`;
}

function loginIsLimited(key) {
  const current = failedLogins.get(key);
  if (!current || current.expiresAt <= Date.now()) {
    failedLogins.delete(key);
    return false;
  }
  return current.count >= FAILED_LOGIN_LIMIT;
}

function recordFailedLogin(key) {
  const now = Date.now();
  const current = failedLogins.get(key);
  if (!current || current.expiresAt <= now) {
    failedLogins.set(key, { count: 1, expiresAt: now + FAILED_LOGIN_WINDOW_MS });
  } else {
    current.count += 1;
  }
  if (failedLogins.size > 10000) {
    for (const [candidate, entry] of failedLogins) {
      if (entry.expiresAt <= now) failedLogins.delete(candidate);
    }
  }
}

function clearFailedLogin(key) {
  failedLogins.delete(key);
}

function sendSessionCookie(res, sessionType, token) {
  res.cookie(cookieName(sessionType), token, cookieOptions(sessionType));
}

function clearSessionCookie(res, sessionType) {
  const options = cookieOptions(sessionType);
  delete options.maxAge;
  res.clearCookie(cookieName(sessionType), options);
}

async function createSession(store, res, account, sessionType) {
  const token = createSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * DAY_MS);
  await store.createSession({
    tokenHash: hashSessionToken(token),
    accountId: account.id,
    sessionType,
    expiresAt,
  });
  sendSessionCookie(res, sessionType, token);
}

function requireSession(store, sessionType) {
  return async (req, res, next) => {
    try {
      const token = parseCookies(req.headers.cookie)[cookieName(sessionType)];
      if (!token) return res.status(401).json({ code: 'LOGIN_REQUIRED' });
      const account = await store.findSession(hashSessionToken(token), sessionType);
      if (!account || !account.isActive || account.role !== (sessionType === 'admin' ? 'admin' : 'customer')) {
        return res.status(401).json({ code: 'LOGIN_REQUIRED' });
      }
      if (sessionType === 'app' && planIsExpired(account)) {
        return res.status(403).json({ code: 'PLAN_EXPIRED' });
      }
      req.account = account;
      req.sessionTokenHash = hashSessionToken(token);
      next();
    } catch (error) {
      next(error);
    }
  };
}

async function verifyLoginPassword(password, account) {
  const candidate = typeof password === 'string' ? password : '';
  if (candidate.length > 128 || !account) {
    await verifyPassword(candidate, '00000000000000000000000000000000', '0'.repeat(64));
    return false;
  }
  return verifyPassword(candidate, account.passwordSalt, account.passwordHash);
}

function validPassword(password) {
  return typeof password === 'string' && password.length >= 10 && password.length <= 128;
}

function makeActivationUrl(number, message) {
  const normalizedNumber = normalizeWhatsAppNumber(number);
  if (!normalizedNumber) return null;
  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message || DEFAULT_ACTIVATION_MESSAGE)}`;
}

function createApp({ store, allowedOrigins = getAllowedOrigins() }) {
  if (!store) throw new Error('A data store is required.');
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(addSecurityHeaders);
  app.use(cors(allowedOrigins));
  app.use(express.json({ limit: '16kb' }));

  const requireUserSession = requireSession(store, 'app');
  const requireAdminSession = requireSession(store, 'admin');
  const trustedOrigin = requireTrustedOrigin(allowedOrigins);

  app.get('/healthz', async (_req, res, next) => {
    try {
      await store.healthCheck();
      res.json({ status: 'ok' });
    } catch (error) {
      next(error);
    }
  });

  app.get('/', (_req, res) => res.redirect('/admin'));
  app.get('/admin', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));
  app.use('/admin-assets', express.static(path.join(__dirname, 'public'), {
    dotfiles: 'deny',
    fallthrough: false,
    index: false,
  }));

  app.get('/api/public/config', async (_req, res, next) => {
    try {
      const number = await store.getSetting('whatsapp_number');
      const message = await store.getSetting('whatsapp_message');
      res.setHeader('Cache-Control', 'no-store');
      res.json({ activateUrl: makeActivationUrl(number, message) });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/auth/login', trustedOrigin, async (req, res, next) => {
    try {
      const username = normalizeUsername(req.body?.username);
      const password = req.body?.password;
      const key = failureKey(req, username);
      if (loginIsLimited(key)) return res.status(429).json({ code: 'RATE_LIMITED', error: 'Too many attempts. Try again later.' });
      const account = username ? await store.findAccountByUsername(username) : null;
      const passwordMatches = await verifyLoginPassword(password, account);
      if (!passwordMatches || !account || account.role !== 'customer') {
        recordFailedLogin(key);
        return res.status(401).json({ code: 'INVALID_CREDENTIALS', error: 'Username or password is incorrect.' });
      }
      if (!account.isActive) return res.status(403).json({ code: 'ACCOUNT_DISABLED', error: 'This account is inactive.' });
      if (planIsExpired(account)) return res.status(403).json({ code: 'PLAN_EXPIRED', error: 'Your plan has expired.' });
      clearFailedLogin(key);
      await createSession(store, res, account, 'app');
      res.setHeader('Cache-Control', 'no-store');
      res.json({ user: publicAccount(account) });
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/auth/session', requireUserSession, (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ user: publicAccount(req.account) });
  });

  app.post('/api/auth/logout', trustedOrigin, async (req, res, next) => {
    try {
      const token = parseCookies(req.headers.cookie)[USER_COOKIE];
      if (token) await store.deleteSession(hashSessionToken(token));
      clearSessionCookie(res, 'app');
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/login', trustedOrigin, async (req, res, next) => {
    try {
      const username = normalizeUsername(req.body?.username);
      const password = req.body?.password;
      const key = failureKey(req, `admin:${username || 'invalid'}`);
      if (loginIsLimited(key)) return res.status(429).json({ code: 'RATE_LIMITED', error: 'Too many attempts. Try again later.' });
      const account = username ? await store.findAccountByUsername(username) : null;
      const passwordMatches = await verifyLoginPassword(password, account);
      if (!passwordMatches || !account || account.role !== 'admin' || !account.isActive) {
        recordFailedLogin(key);
        return res.status(401).json({ code: 'INVALID_CREDENTIALS', error: 'Username or password is incorrect.' });
      }
      clearFailedLogin(key);
      await createSession(store, res, account, 'admin');
      res.setHeader('Cache-Control', 'no-store');
      res.json({ user: { username: account.username } });
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/admin/session', requireAdminSession, (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ user: { username: _req.account.username } });
  });

  app.post('/api/admin/logout', trustedOrigin, async (req, res, next) => {
    try {
      const token = parseCookies(req.headers.cookie)[ADMIN_COOKIE];
      if (token) await store.deleteSession(hashSessionToken(token));
      clearSessionCookie(res, 'admin');
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/admin/users', requireAdminSession, async (_req, res, next) => {
    try {
      const users = await store.listCustomers();
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        users: users.map((user) => ({
          ...user,
          status: !user.isActive ? 'disabled' : planIsExpired(user) ? 'expired' : 'active',
        })),
      });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/users', trustedOrigin, requireAdminSession, async (req, res, next) => {
    try {
      const username = normalizeUsername(req.body?.username);
      const planName = String(req.body?.planName || 'Monthly').trim().slice(0, 48);
      const days = Number(req.body?.days);
      if (!username) return res.status(400).json({ error: 'Username must be 3–32 letters, numbers, dots, underscores or hyphens.' });
      if (!Number.isInteger(days) || days < 1 || days > 3650) return res.status(400).json({ error: 'Plan days must be between 1 and 3650.' });
      if (!planName) return res.status(400).json({ error: 'Plan name is required.' });
      if (await store.findAccountByUsername(username)) return res.status(409).json({ error: 'That username already exists.' });

      const temporaryPassword = createTemporaryPassword();
      const password = await hashPassword(temporaryPassword);
      const planExpiresAt = new Date(Date.now() + days * DAY_MS);
      const user = await store.createAccount({
        username,
        role: 'customer',
        passwordSalt: password.salt,
        passwordHash: password.hash,
        planName,
        planExpiresAt,
      });
      res.status(201).json({
        user: { id: user.id, username: user.username, planName: user.planName, planExpiresAt: user.planExpiresAt },
        temporaryPassword,
      });
    } catch (error) {
      if (error?.code === '23505') return res.status(409).json({ error: 'That username already exists.' });
      next(error);
    }
  });

  app.post('/api/admin/users/:id/renew', trustedOrigin, requireAdminSession, async (req, res, next) => {
    try {
      const days = Number(req.body?.days);
      const planName = String(req.body?.planName || '').trim().slice(0, 48);
      if (!Number.isInteger(days) || days < 1 || days > 3650) return res.status(400).json({ error: 'Plan days must be between 1 and 3650.' });
      const user = await store.renewCustomer(req.params.id, { days, planName });
      if (!user) return res.status(404).json({ error: 'Account not found.' });
      res.json({ user });
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/users/:id/expire', trustedOrigin, requireAdminSession, async (req, res, next) => {
    try {
      if (!(await store.expireCustomer(req.params.id))) return res.status(404).json({ error: 'Account not found.' });
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  });

  app.patch('/api/admin/users/:id/active', trustedOrigin, requireAdminSession, async (req, res, next) => {
    try {
      if (typeof req.body?.isActive !== 'boolean') return res.status(400).json({ error: 'isActive must be true or false.' });
      if (!(await store.setCustomerActive(req.params.id, req.body.isActive))) return res.status(404).json({ error: 'Account not found.' });
      res.status(204).end();
    } catch (error) {
      next(error);
    }
  });

  app.post('/api/admin/users/:id/reset-password', trustedOrigin, requireAdminSession, async (req, res, next) => {
    try {
      const temporaryPassword = createTemporaryPassword();
      const password = await hashPassword(temporaryPassword);
      if (!(await store.updateAccountPassword(req.params.id, password))) return res.status(404).json({ error: 'Account not found.' });
      res.json({ temporaryPassword });
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/admin/settings', requireAdminSession, async (_req, res, next) => {
    try {
      const whatsappNumber = await store.getSetting('whatsapp_number');
      const whatsappMessage = await store.getSetting('whatsapp_message');
      res.setHeader('Cache-Control', 'no-store');
      res.json({ whatsappNumber, whatsappMessage });
    } catch (error) {
      next(error);
    }
  });

  app.put('/api/admin/settings', trustedOrigin, requireAdminSession, async (req, res, next) => {
    try {
      const rawNumber = String(req.body?.whatsappNumber || '').trim();
      const whatsappNumber = rawNumber ? normalizeWhatsAppNumber(rawNumber) : '';
      if (rawNumber && !whatsappNumber) return res.status(400).json({ error: 'Enter a valid international WhatsApp number.' });
      const whatsappMessage = String(req.body?.whatsappMessage || DEFAULT_ACTIVATION_MESSAGE).trim();
      if (whatsappMessage.length > 300) return res.status(400).json({ error: 'The activation message must be 300 characters or fewer.' });
      await store.setSettings({ whatsappNumber, whatsappMessage: whatsappMessage || DEFAULT_ACTIVATION_MESSAGE });
      res.json({ whatsappNumber, whatsappMessage: whatsappMessage || DEFAULT_ACTIVATION_MESSAGE });
    } catch (error) {
      next(error);
    }
  });

  app.use((error, _req, res, _next) => {
    console.error('Hairflix backend request failed:', error?.name || 'Error', error?.code || 'unknown');
    if (res.headersSent) return;
    if (error?.status === 400) return res.status(400).json({ error: 'Invalid request body.' });
    res.status(500).json({ error: 'Something went wrong. Try again.' });
  });

  return app;
}

async function bootstrapAdmin(store) {
  if (await store.hasAdmin()) return;
  const username = normalizeUsername(process.env.ADMIN_USERNAME);
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !validPassword(password)) {
    throw new Error('Configure ADMIN_USERNAME and ADMIN_PASSWORD before starting a new account service.');
  }
  const hashed = await hashPassword(password);
  await store.createAccount({
    username,
    role: 'admin',
    passwordSalt: hashed.salt,
    passwordHash: hashed.hash,
    isActive: true,
  });
}

async function start() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required.');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const store = createStore(pool);
  await store.initialize();
  await bootstrapAdmin(store);
  const app = createApp({ store });
  const port = Number(process.env.PORT) || 3000;
  const server = app.listen(port, '0.0.0.0', () => console.log(`Hairflix account service listening on port ${port}`));

  const stop = async () => {
    server.close(async () => {
      await store.close();
      process.exit(0);
    });
  };
  process.on('SIGTERM', stop);
  process.on('SIGINT', stop);
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Hairflix account service could not start:', error?.name || 'Error', error?.code || 'configuration');
    process.exitCode = 1;
  });
}

module.exports = { createApp, getAllowedOrigins, planIsExpired };

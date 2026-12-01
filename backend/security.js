'use strict';

const crypto = require('node:crypto');
const { promisify } = require('node:util');

const scrypt = promisify(crypto.scrypt);
const SCRYPT_OPTIONS = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const derived = await scrypt(password, salt, 32, SCRYPT_OPTIONS);
  return { salt: salt.toString('hex'), hash: derived.toString('hex') };
}

async function verifyPassword(password, saltHex, hashHex) {
  if (!/^[\da-f]{32}$/i.test(saltHex || '') || !/^[\da-f]{64}$/i.test(hashHex || '')) {
    return false;
  }
  const expected = Buffer.from(hashHex, 'hex');
  const derived = await scrypt(password, Buffer.from(saltHex, 'hex'), expected.length, SCRYPT_OPTIONS);
  return crypto.timingSafeEqual(derived, expected);
}

function hashSessionToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function createSessionToken() {
  return crypto.randomBytes(32).toString('base64url');
}

function createTemporaryPassword() {
  return crypto.randomBytes(18).toString('base64url');
}

function normalizeUsername(value) {
  const username = String(value || '').trim().toLowerCase();
  return /^[a-z0-9._-]{3,32}$/.test(username) ? username : null;
}

function normalizeWhatsAppNumber(value) {
  const number = String(value || '').trim().replace(/[^\d+]/g, '');
  if (!/^\+?[1-9]\d{7,14}$/.test(number)) return null;
  return number.replace(/^\+/, '');
}

function parseCookies(header) {
  const cookies = Object.create(null);
  for (const part of String(header || '').split(';')) {
    const index = part.indexOf('=');
    if (index < 1) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    try {
      cookies[key] = decodeURIComponent(value);
    } catch {
      cookies[key] = value;
    }
  }
  return cookies;
}

module.exports = {
  createSessionToken,
  createTemporaryPassword,
  hashPassword,
  hashSessionToken,
  normalizeUsername,
  normalizeWhatsAppNumber,
  parseCookies,
  verifyPassword,
};

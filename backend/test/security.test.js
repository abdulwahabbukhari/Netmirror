'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createSessionToken,
  createTemporaryPassword,
  hashPassword,
  hashSessionToken,
  normalizeUsername,
  normalizeWhatsAppNumber,
  parseCookies,
  verifyPassword,
} = require('../security');

test('passwords are salted and verified without storing the original', async () => {
  const first = await hashPassword('correct-horse-battery');
  const second = await hashPassword('correct-horse-battery');
  assert.notEqual(first.salt, second.salt);
  assert.notEqual(first.hash, 'correct-horse-battery');
  assert.equal(await verifyPassword('correct-horse-battery', first.salt, first.hash), true);
  assert.equal(await verifyPassword('incorrect-password', first.salt, first.hash), false);
});

test('session tokens are random and stored as one-way hashes', () => {
  const one = createSessionToken();
  const two = createSessionToken();
  assert.notEqual(one, two);
  assert.notEqual(hashSessionToken(one), one);
  assert.equal(hashSessionToken(one).length, 64);
});

test('generated temporary passwords meet the login length requirement', () => {
  assert.ok(createTemporaryPassword().length >= 10);
});

test('username normalization accepts only the supported format', () => {
  assert.equal(normalizeUsername('  Harry.Flix_2 '), 'harry.flix_2');
  assert.equal(normalizeUsername('ab'), null);
  assert.equal(normalizeUsername('user name'), null);
});

test('WhatsApp number normalization requires an international number', () => {
  assert.equal(normalizeWhatsAppNumber('+1 (555) 123-4567'), '15551234567');
  assert.equal(normalizeWhatsAppNumber('5551234'), null);
});

test('cookie parsing handles multiple values and malformed encoding', () => {
  const cookies = parseCookies('hf_session=abc%2Fdef; theme=dark; bad=%E0%A4%A');
  assert.equal(cookies.hf_session, 'abc/def');
  assert.equal(cookies.theme, 'dark');
  assert.equal(cookies.bad, '%E0%A4%A');
});

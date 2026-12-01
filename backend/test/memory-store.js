'use strict';

const { randomUUID } = require('node:crypto');

function cloneAccount(account) {
  return account ? { ...account } : null;
}

class MemoryStore {
  constructor() {
    this.accounts = new Map();
    this.sessions = new Map();
    this.settings = new Map();
  }

  async initialize() {}
  async healthCheck() {}
  async close() {}

  async hasAdmin() {
    return [...this.accounts.values()].some((account) => account.role === 'admin');
  }

  async createAccount(input) {
    const account = {
      id: input.id || randomUUID(),
      username: input.username,
      role: input.role,
      passwordSalt: input.passwordSalt,
      passwordHash: input.passwordHash,
      isActive: input.isActive ?? true,
      planName: input.planName || '',
      planExpiresAt: input.planExpiresAt ? new Date(input.planExpiresAt) : null,
      createdAt: new Date(),
    };
    this.accounts.set(account.id, account);
    return cloneAccount(account);
  }

  async findAccountByUsername(username) {
    return cloneAccount([...this.accounts.values()].find((account) => account.username === username));
  }

  async createSession(session) {
    this.sessions.set(session.tokenHash, { ...session });
  }

  async findSession(tokenHash, sessionType) {
    const session = this.sessions.get(tokenHash);
    if (!session || session.sessionType !== sessionType || new Date(session.expiresAt).getTime() <= Date.now()) return null;
    return cloneAccount(this.accounts.get(session.accountId));
  }

  async deleteSession(tokenHash) {
    this.sessions.delete(tokenHash);
  }

  async deleteSessionsForAccount(accountId) {
    for (const [tokenHash, session] of this.sessions) {
      if (session.accountId === accountId) this.sessions.delete(tokenHash);
    }
  }

  async listCustomers() {
    return [...this.accounts.values()]
      .filter((account) => account.role === 'customer')
      .sort((a, b) => b.createdAt - a.createdAt)
      .map(cloneAccount);
  }

  async getCustomerById(id) {
    const account = this.accounts.get(id);
    return account?.role === 'customer' ? cloneAccount(account) : null;
  }

  async renewCustomer(id, { days, planName }) {
    const account = this.accounts.get(id);
    if (!account || account.role !== 'customer') return null;
    const start = Math.max(Date.now(), account.planExpiresAt?.getTime() || 0);
    account.planExpiresAt = new Date(start + days * 24 * 60 * 60 * 1000);
    if (planName) account.planName = planName;
    account.isActive = true;
    return cloneAccount(account);
  }

  async expireCustomer(id) {
    const account = this.accounts.get(id);
    if (!account || account.role !== 'customer') return false;
    account.planExpiresAt = new Date();
    await this.deleteSessionsForAccount(id);
    return true;
  }

  async setCustomerActive(id, isActive) {
    const account = this.accounts.get(id);
    if (!account || account.role !== 'customer') return false;
    account.isActive = isActive;
    if (!isActive) await this.deleteSessionsForAccount(id);
    return true;
  }

  async updateAccountPassword(id, { passwordSalt, passwordHash }) {
    const account = this.accounts.get(id);
    if (!account || account.role !== 'customer') return false;
    account.passwordSalt = passwordSalt;
    account.passwordHash = passwordHash;
    await this.deleteSessionsForAccount(id);
    return true;
  }

  async getSetting(key) {
    return this.settings.get(key) || '';
  }

  async setSettings({ whatsappNumber, whatsappMessage }) {
    this.settings.set('whatsapp_number', whatsappNumber);
    this.settings.set('whatsapp_message', whatsappMessage);
  }
}

module.exports = { MemoryStore };

'use strict';

const { randomUUID } = require('node:crypto');

function createStore(pool) {
  return {
    async initialize() {
      const fs = require('node:fs/promises');
      const schema = await fs.readFile(require('node:path').join(__dirname, 'schema.sql'), 'utf8');
      await pool.query(schema);
    },

    async hasAdmin() {
      const result = await pool.query("SELECT 1 FROM accounts WHERE role = 'admin' LIMIT 1");
      return result.rowCount > 0;
    },

    async createAccount({ id = randomUUID(), username, role, passwordSalt, passwordHash, isActive = true, planName = '', planExpiresAt = null }) {
      const result = await pool.query(
        `INSERT INTO accounts (id, username, role, password_salt, password_hash, is_active, plan_name, plan_expires_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         RETURNING id, username, role, is_active AS "isActive", plan_name AS "planName",
                   plan_expires_at AS "planExpiresAt", created_at AS "createdAt"`,
        [id, username, role, passwordSalt, passwordHash, isActive, planName, planExpiresAt]
      );
      return result.rows[0];
    },

    async findAccountByUsername(username) {
      const result = await pool.query(
        `SELECT id, username, role, password_salt AS "passwordSalt", password_hash AS "passwordHash",
                is_active AS "isActive", plan_name AS "planName",
                plan_expires_at AS "planExpiresAt", created_at AS "createdAt"
         FROM accounts WHERE username = $1`,
        [username]
      );
      return result.rows[0] || null;
    },

    async createSession({ tokenHash, accountId, sessionType, expiresAt }) {
      await pool.query(
        `INSERT INTO sessions (token_hash, account_id, session_type, expires_at)
         VALUES ($1, $2, $3, $4)`,
        [tokenHash, accountId, sessionType, expiresAt]
      );
    },

    async findSession(tokenHash, sessionType) {
      const result = await pool.query(
        `SELECT a.id, a.username, a.role, a.is_active AS "isActive",
                a.plan_name AS "planName", a.plan_expires_at AS "planExpiresAt",
                a.created_at AS "createdAt"
         FROM sessions s
         JOIN accounts a ON a.id = s.account_id
         WHERE s.token_hash = $1 AND s.session_type = $2 AND s.expires_at > NOW()`,
        [tokenHash, sessionType]
      );
      return result.rows[0] || null;
    },

    async deleteSession(tokenHash) {
      await pool.query('DELETE FROM sessions WHERE token_hash = $1', [tokenHash]);
    },

    async deleteSessionsForAccount(accountId) {
      await pool.query('DELETE FROM sessions WHERE account_id = $1', [accountId]);
    },

    async listCustomers() {
      const result = await pool.query(
        `SELECT id, username, is_active AS "isActive", plan_name AS "planName",
                plan_expires_at AS "planExpiresAt", created_at AS "createdAt"
         FROM accounts WHERE role = 'customer' ORDER BY created_at DESC`
      );
      return result.rows;
    },

    async getCustomerById(id) {
      const result = await pool.query(
        `SELECT id, username, is_active AS "isActive", plan_name AS "planName",
                plan_expires_at AS "planExpiresAt", created_at AS "createdAt"
         FROM accounts WHERE id = $1 AND role = 'customer'`,
        [id]
      );
      return result.rows[0] || null;
    },

    async renewCustomer(id, { days, planName }) {
      const result = await pool.query(
        `UPDATE accounts
         SET plan_expires_at = GREATEST(COALESCE(plan_expires_at, NOW()), NOW()) + ($2::int * INTERVAL '1 day'),
             plan_name = COALESCE(NULLIF($3, ''), plan_name),
             is_active = TRUE
         WHERE id = $1 AND role = 'customer'
         RETURNING id, username, is_active AS "isActive", plan_name AS "planName",
                   plan_expires_at AS "planExpiresAt", created_at AS "createdAt"`,
        [id, days, planName]
      );
      return result.rows[0] || null;
    },

    async expireCustomer(id) {
      const result = await pool.query(
        `UPDATE accounts SET plan_expires_at = NOW()
         WHERE id = $1 AND role = 'customer'
         RETURNING id`,
        [id]
      );
      if (!result.rowCount) return false;
      await this.deleteSessionsForAccount(id);
      return true;
    },

    async setCustomerActive(id, isActive) {
      const result = await pool.query(
        `UPDATE accounts SET is_active = $2
         WHERE id = $1 AND role = 'customer'
         RETURNING id`,
        [id, isActive]
      );
      if (!result.rowCount) return false;
      if (!isActive) await this.deleteSessionsForAccount(id);
      return true;
    },

    async updateAccountPassword(id, { passwordSalt, passwordHash }) {
      const result = await pool.query(
        `UPDATE accounts SET password_salt = $2, password_hash = $3
         WHERE id = $1 AND role = 'customer' RETURNING id`,
        [id, passwordSalt, passwordHash]
      );
      if (!result.rowCount) return false;
      await this.deleteSessionsForAccount(id);
      return true;
    },

    async getSetting(key) {
      const result = await pool.query('SELECT setting_value FROM settings WHERE setting_key = $1', [key]);
      return result.rows[0]?.setting_value ?? '';
    },

    async setSettings({ whatsappNumber, whatsappMessage }) {
      await pool.query(
        `INSERT INTO settings (setting_key, setting_value) VALUES ('whatsapp_number', $1)
         ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value`,
        [whatsappNumber]
      );
      await pool.query(
        `INSERT INTO settings (setting_key, setting_value) VALUES ('whatsapp_message', $1)
         ON CONFLICT (setting_key) DO UPDATE SET setting_value = EXCLUDED.setting_value`,
        [whatsappMessage]
      );
    },

    async healthCheck() {
      await pool.query('SELECT 1');
    },

    async close() {
      await pool.end();
    },
  };
}

module.exports = { createStore };

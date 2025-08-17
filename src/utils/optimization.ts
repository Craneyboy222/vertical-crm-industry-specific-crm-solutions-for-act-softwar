/* Optimization utilities */
import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const query = async (text: string, params: any[]) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
};

export const optimizeDatabase = async () => {
  await query('CREATE INDEX IF NOT EXISTS idx_contacts_user_id ON Contacts(user_id);', []);
  await query('CREATE INDEX IF NOT EXISTS idx_leads_user_id ON Leads(user_id);', []);
  await query('CREATE INDEX IF NOT EXISTS idx_deals_user_id ON Deals(user_id);', []);
};

export default pool;
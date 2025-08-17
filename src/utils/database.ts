import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

const executeQuery = async (query: string, params: any[] = []) => {
  const client = await pool.connect();
  try {
    const res = await client.query(query, params);
    return res.rows;
  } catch (err) {
    Logger.error('Database query error:', err);
    throw err;
  } finally {
    client.release();
  }
};

export { executeQuery };
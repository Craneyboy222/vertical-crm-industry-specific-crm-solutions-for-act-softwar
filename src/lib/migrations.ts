import { Pool } from 'pg';

export const runMigrations = async (pool: Pool): Promise<void> => {
  const client = await pool.connect();
  try {
    await client.query('CREATE TABLE IF NOT EXISTS migrations (id SERIAL PRIMARY KEY, name VARCHAR(255) NOT NULL, run_on TIMESTAMP NOT NULL DEFAULT NOW())');
    console.log('Migrations table ensured');
    // Add specific migration scripts here
  } catch (err) {
    console.error('Migration script error:', err);
    throw err;
  } finally {
    client.release();
  }
};

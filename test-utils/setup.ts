import { Pool } from 'pg';

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.connect();
});

afterAll(async () => {
  await pool.end();
});
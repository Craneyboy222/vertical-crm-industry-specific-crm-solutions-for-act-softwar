import { pool } from './setup';

export async function clearDatabase() {
  const client = await pool.connect();
  try {
    await client.query('TRUNCATE TABLE users, contacts, leads, deals, tasks, documents, reports, notifications, settings RESTART IDENTITY CASCADE');
  } finally {
    client.release();
  }
}

beforeEach(async () => {
  await clearDatabase();
});
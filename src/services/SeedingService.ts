import { Pool } from 'pg';

class SeedingService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async seed(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('INSERT INTO users(name, email, role) VALUES($1, $2, $3)', ['Sample User', 'user@example.com', 'admin']);
      console.log('Database seeding completed');
    } catch (err) {
      console.error('Seeding error:', err);
      throw err;
    } finally {
      client.release();
    }
  }
}

export default SeedingService;

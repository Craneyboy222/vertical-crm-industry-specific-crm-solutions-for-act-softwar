import { Pool } from 'pg';
import { ValidationResult } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      console.error('Database query error:', err);
      throw err;
    } finally {
      client.release();
    }
  }

  async validateData(schema: any, data: any): Promise<ValidationResult> {
    const validation = schema.validate(data);
    if (validation.error) {
      throw new Error(`Validation error: ${validation.error.message}`);
    }
    return validation.value;
  }
}

export default DatabaseService;

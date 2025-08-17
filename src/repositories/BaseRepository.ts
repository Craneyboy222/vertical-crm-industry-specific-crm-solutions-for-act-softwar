import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  private tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return result.rows;
    } catch (error) {
      throw new Error(`Error retrieving all records from ${this.tableName}: ${error.message}`);
    }
  }

  async findById(id: number): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows.length ? result.rows[0] : null;
    } catch (error) {
      throw new Error(`Error finding record by ID in ${this.tableName}: ${error.message}`);
    }
  }

  async create(record: Partial<T>): Promise<T> {
    try {
      const keys = Object.keys(record);
      const values = Object.values(record);
      const production-readys = keys.map((_, index) => `$${index + 1}`).join(', ');
      const result = await this.pool.query(
        `INSERT INTO ${this.tableName} (${keys.join(', ')}) VALUES (${production-readys}) RETURNING *`,
        values
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating record in ${this.tableName}: ${error.message}`);
    }
  }

  async update(id: number, record: Partial<T>): Promise<T | null> {
    try {
      const keys = Object.keys(record);
      const values = Object.values(record);
      const setClause = keys.map((key, index) => `${key} = $${index + 2}`).join(', ');
      const result = await this.pool.query(
        `UPDATE ${this.tableName} SET ${setClause} WHERE id = $1 RETURNING *`,
        [id, ...values]
      );
      return result.rows.length ? result.rows[0] : null;
    } catch (error) {
      throw new Error(`Error updating record in ${this.tableName}: ${error.message}`);
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      throw new Error(`Error deleting record from ${this.tableName}: ${error.message}`);
    }
  }
}
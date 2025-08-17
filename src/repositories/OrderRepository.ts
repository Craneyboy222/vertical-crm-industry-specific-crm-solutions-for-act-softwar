import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Order> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async findOrdersByUserId(userId: number): Promise<Order[]> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE user_id = $1', [userId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Error finding orders by user ID: ${error.message}`);
    }
  }

  // Additional order-specific data access methods
}
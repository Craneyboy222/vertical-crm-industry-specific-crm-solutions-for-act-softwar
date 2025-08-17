import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async findReviewsByProductId(productId: number): Promise<Review[]> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE product_id = $1', [productId]);
      return result.rows;
    } catch (error) {
      throw new Error(`Error finding reviews by product ID: ${error.message}`);
    }
  }

  // Additional review-specific data access methods
}
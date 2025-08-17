import { Pool } from 'pg';
import { Product } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<Product> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  // Add product-specific data access methods
}
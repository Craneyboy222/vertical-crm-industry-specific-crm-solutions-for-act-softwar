import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  // Add category-specific data access methods
}
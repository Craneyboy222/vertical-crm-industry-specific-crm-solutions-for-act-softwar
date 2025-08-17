import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validate } from 'jsonschema';
import { ErrorHandler, handleError } from '../utils/errorHandler';
import { logger } from '../utils/logger';
import { authenticate, authorize } from '../middlewares/auth';

// Initialize PostgreSQL pool connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Schema validation for request payloads
const productSchema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    description: { type: 'string' },
    price: { type: 'number' },
    category: { type: 'string' }
  },
  required: ['name', 'price'],
  additionalProperties: false
};

// Product management service
export const ProductService = {
  async createProduct(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'admin');

      const validation = validate(req.body, productSchema);
      if (!validation.valid) {
        throw new ErrorHandler(400, 'Invalid request data');
      }

      const { name, description, price, category } = req.body;
      const result = await pool.query(
        'INSERT INTO products (name, description, price, category, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING *',
        [name, description, price, category]
      );
      logger.info('Product created successfully', result.rows[0]);
      res.status(201).json(result.rows[0]);
    } catch (error) {
      handleError(error, res);
    }
  },

  async getProducts(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);

      const result = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
      res.status(200).json(result.rows);
    } catch (error) {
      handleError(error, res);
    }
  },

  async updateProduct(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'admin');

      const validation = validate(req.body, productSchema);
      if (!validation.valid) {
        throw new ErrorHandler(400, 'Invalid request data');
      }

      const { id } = req.params;
      const { name, description, price, category } = req.body;
      const result = await pool.query(
        'UPDATE products SET name = $1, description = $2, price = $3, category = $4 WHERE id = $5 RETURNING *',
        [name, description, price, category, id]
      );
      if (result.rows.length === 0) {
        throw new ErrorHandler(404, 'Product not found');
      }
      logger.info('Product updated successfully', result.rows[0]);
      res.status(200).json(result.rows[0]);
    } catch (error) {
      handleError(error, res);
    }
  },

  async deleteProduct(req: Request, res: Response, next: NextFunction) {
    try {
      authenticate(req);
      authorize(req, 'admin');

      const { id } = req.params;
      const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        throw new ErrorHandler(404, 'Product not found');
      }
      logger.info('Product deleted successfully', result.rows[0]);
      res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
      handleError(error, res);
    }
  }
};

import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middleware/auth';
import { logError } from '../middleware/logger';
import { Product } from '../models/Product';

const router = express.Router();

// Error handling middleware
const handleError = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logError(err);
  res.status(500).json({ message: 'Internal Server Error' });
};

// GET /api/products - List products
router.get('/', authenticateUser, authorizeRole(['admin', 'manager']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// POST /api/products - Create a new product
router.post('/', [
  authenticateUser,
  authorizeRole(['admin']),
  body('name').isString().notEmpty(),
  body('price').isFloat({ gt: 0 }),
  body('description').isString().optional()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { name, price, description } = req.body;
    const product = await Product.create({ name, price, description });
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id - Update a product
router.put('/:id', [
  authenticateUser,
  authorizeRole(['admin']),
  param('id').isInt(),
  body('name').isString().optional(),
  body('price').isFloat({ gt: 0 }).optional(),
  body('description').isString().optional()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { id } = req.params;
    const { name, price, description } = req.body;
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.update({ name, price, description });
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id - Delete a product
router.delete('/:id', [
  authenticateUser,
  authorizeRole(['admin']),
  param('id').isInt()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await product.destroy();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.use(handleError);

export default router;

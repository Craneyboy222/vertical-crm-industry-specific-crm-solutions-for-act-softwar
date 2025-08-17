import express from 'express';
import { check, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { createOrder, getOrder, updateOrder, deleteOrder } from '../controllers/orders';
import { Order } from '../models/order';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for request validation
const orderValidationRules = [
  check('user_id').isInt().withMessage('User ID must be an integer'),
  check('product_id').isInt().withMessage('Product ID must be an integer'),
  check('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  check('status').isIn(['pending', 'completed', 'shipped', 'canceled']).withMessage('Invalid order status')
];

// Create a new order
router.post('/orders', authenticateToken, authorizeRole(['user', 'admin']), orderValidationRules, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation error:', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const order = await createOrder(req.body);
    logger.info(`Order created with ID: ${order.id}`);
    res.status(201).json(order);
  } catch (error) {
    logger.error('Error creating order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Get an order by ID
router.get('/orders/:id', authenticateToken, authorizeRole(['user', 'admin']), async (req, res) => {
  try {
    const order = await getOrder(parseInt(req.params.id));
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    logger.error('Error fetching order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Update an existing order
router.put('/orders/:id', authenticateToken, authorizeRole(['admin']), orderValidationRules, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation error:', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const order = await updateOrder(parseInt(req.params.id), req.body);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    logger.info(`Order updated with ID: ${order.id}`);
    res.json(order);
  } catch (error) {
    logger.error('Error updating order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Delete an order
router.delete('/orders/:id', authenticateToken, authorizeRole(['admin']), async (req, res) => {
  try {
    const success = await deleteOrder(parseInt(req.params.id));
    if (!success) {
      return res.status(404).json({ error: 'Order not found' });
    }
    logger.info(`Order deleted with ID: ${req.params.id}`);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting order:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;

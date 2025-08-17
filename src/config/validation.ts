import { body, param } from 'express-validator';
export const validateUser = [
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('role').isIn(['admin', 'user', 'manager'])
];
export const validateContact = [
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('phone').isMobilePhone()
];
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';
import { validateLoginInput, validateRegisterInput } from '../validators/authValidators';
import { User } from '../models/User';

const pool = new Pool();

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';

// Function to generate JWT token
const generateToken = (user: User): string => {
  return jwt.sign({ userId: user.id, role: user.role }, SECRET_KEY, {
    expiresIn: '1h'
  });
};

// Middleware to handle user registration
export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { error } = validateRegisterInput(req.body);
    if (error) {
      res.status(400).json({ error: error.details[0].message });
      return;
    }

    const { name, email, password, role } = req.body;

    const client = await pool.connect();
    const userCheck = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
    if (userCheck.rows.length) {
      res.status(409).json({ error: 'User already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await client.query(
      'INSERT INTO Users (name, email, password, role, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING id',
      [name, email, hashedPassword, role]
    );

    const token = generateToken({ id: result.rows[0].id, name, email, role } as User);
    res.status(201).json({ token });
  } catch (err) {
    logger.error('Registration Error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Middleware to handle user login
export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { error } = validateLoginInput(req.body);
    if (error) {
      res.status(400).json({ error: error.details[0].message });
      return;
    }

    const { email, password } = req.body;
    const client = await pool.connect();
    const userCheck = await client.query('SELECT * FROM Users WHERE email = $1', [email]);

    if (!userCheck.rows.length) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const user = userCheck.rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = generateToken(user);
    res.status(200).json({ token });
  } catch (err) {
    logger.error('Login Error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Middleware to authenticate token
export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Access token required' });
    return;
  }

  jwt.verify(token, SECRET_KEY, (err: any, user: any) => {
    if (err) {
      res.status(403).json({ error: 'Invalid token' });
      return;
    }
    req.user = user;
    next();
  });
};
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { validationResult } from 'express-validator';

const pool = new Pool({
  user: 'yourDatabaseUser',
  host: 'yourDatabaseHost',
  database: 'yourDatabaseName',
  password: 'yourDatabasePassword',
  port: 5432,
});

const JWT_SECRET = 'yourSecretKey';

export class UserService {
  /**
   * Register a new user
   */
  static async register(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, password, role } = req.body;
    try {
      const client = await pool.connect();
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await client.query(
        'INSERT INTO Users (name, email, password, role, created_at) VALUES ($1, $2, $3, $4, NOW()) RETURNING id',
        [name, email, hashedPassword, role]
      );
      client.release();
      return res.status(201).json({ userId: result.rows[0].id });
    } catch (error) {
      console.error('Error registering user:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  /**
   * Login a user
   */
  static async login(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT id, password FROM Users WHERE email = $1', [email]);
      client.release();
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const user = result.rows[0];
      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
      return res.status(200).json({ token });
    } catch (error) {
      console.error('Error logging in user:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  /**
   * Middleware to authenticate user
   */
  static authenticateToken(req: Request, res: Response, next: Function): void {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access Denied' });

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.status(403).json({ error: 'Invalid Token' });
      req.user = user;
      next();
    });
  }

  /**
   * Get user details
   */
  static async getUser(req: Request, res: Response): Promise<Response> {
    const userId = req.user.userId;
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT id, name, email, role FROM Users WHERE id = $1', [userId]);
      client.release();
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.status(200).json(result.rows[0]);
    } catch (error) {
      console.error('Error retrieving user details:', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

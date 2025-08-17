import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { Order } from '../models/order';

// PostgreSQL database connection pool
const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || '5432', 10),
});

// Middleware for order authentication and authorization
export const authenticateOrder = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'Authorization token is required' });
    }

    jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Service to handle order creation
export const createOrder = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { userId, items, total } = req.body;

    try {
        const client = await pool.connect();
        const { rows } = await client.query(
            'INSERT INTO Orders (user_id, items, total, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
            [userId, JSON.stringify(items), total]
        );
        client.release();

        res.status(201).json({ order: rows[0] });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Service to handle order fetching
export const getOrders = async (req: Request, res: Response) => {
    try {
        const client = await pool.connect();
        const { rows } = await client.query('SELECT * FROM Orders WHERE user_id = $1', [req.user.id]);
        client.release();

        res.status(200).json({ orders: rows });
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Request and response validation can be added using middleware like express-validator

// Order TypeScript interface
export interface Order {
    userId: number;
    items: Array<{ productId: number; quantity: number }>;
    total: number;
}

// Additional error handling and logging can be implemented as required

import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { authenticateToken } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool(); // Assume database connection is properly configured

// Utility function to generate a JWT
const generateAccessToken = (user: { id: number, email: string, role: string }) => {
    return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET!, { expiresIn: '1h' });
};

// Register route
router.post('/register', [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('name').notEmpty()
], async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, name } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const { rows } = await pool.query('INSERT INTO Users (name, email, role, created_at) VALUES ($1, $2, $3, $4) RETURNING id',
            [name, email, 'user', new Date()]);
        const userId = rows[0].id;
        res.status(201).json({ userId });
    } catch (error) {
        next(error);
    }
});

// Login route
router.post('/login', [
    body('email').isEmail(),
    body('password').notEmpty()
], async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
        const { rows } = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
        if (rows.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const user = rows[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = generateAccessToken({ id: user.id, email: user.email, role: user.role });
        res.json({ token });
    } catch (error) {
        next(error);
    }
});

// Middleware for error handling
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

export default router;

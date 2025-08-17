import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import { promisify } from 'util';
import { authenticateUser, registerUser } from '../../services/authService';
import { connectToDatabase } from '../../utils/db';
import { errorHandler, validateRequest } from '../../utils/middleware';
import { loginSchema, registerSchema } from '../../validation/authSchemas';

const jwtSign = promisify(jwt.sign);

const SECRET_KEY = process.env.JWT_SECRET_KEY || 'secret';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = await connectToDatabase();

  if (req.method === 'POST') {
    try {
      if (req.url?.includes('/login')) {
        validateRequest(req, loginSchema);
        const { email, password } = req.body;
        const user = await authenticateUser(db, email, password);
        const token = await jwtSign({ userId: user.id }, SECRET_KEY, { expiresIn: '1h' });
        res.status(200).json({ token });
      } else if (req.url?.includes('/register')) {
        validateRequest(req, registerSchema);
        const { name, email, password } = req.body;
        const user = await registerUser(db, name, email, password);
        res.status(201).json({ user });
      } else {
        res.setHeader('Allow', ['POST']);
        res.status(405).end(`Method ${req.method} Not Allowed`);
      }
    } catch (error) {
      errorHandler(res, error);
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;

import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/client';
import { connectToDatabase } from '../../utils/db';
import { errorHandler, authorize, validateRequest } from '../../utils/middleware';
import { userSchema } from '../../validation/userSchemas';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getSession({ req });
  const db = await connectToDatabase();

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  authorize(session, 'admin'); // Only admins can manage users

  if (req.method === 'GET') {
    try {
      const users = await db.collection('users').find().toArray();
      res.status(200).json(users);
    } catch (error) {
      errorHandler(res, error);
    }
  } else if (req.method === 'POST') {
    try {
      validateRequest(req, userSchema);
      const { name, email, role } = req.body;
      const newUser = await db.collection('users').insertOne({ name, email, role, created_at: new Date() });
      res.status(201).json(newUser.ops[0]);
    } catch (error) {
      errorHandler(res, error);
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;

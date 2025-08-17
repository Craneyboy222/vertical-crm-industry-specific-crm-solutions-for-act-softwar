import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { errorHandler, validateRequest } from '../../utils/middleware';
import { categorySchema } from '../../validation/categorySchemas';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = await connectToDatabase();

  if (req.method === 'GET') {
    try {
      const categories = await db.collection('categories').find().toArray();
      res.status(200).json(categories);
    } catch (error) {
      errorHandler(res, error);
    }
  } else if (req.method === 'POST') {
    try {
      validateRequest(req, categorySchema);
      const { name } = req.body;
      const newCategory = await db.collection('categories').insertOne({ name, created_at: new Date() });
      res.status(201).json(newCategory.ops[0]);
    } catch (error) {
      errorHandler(res, error);
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;

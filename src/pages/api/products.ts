import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { errorHandler, validateRequest } from '../../utils/middleware';
import { productSchema } from '../../validation/productSchemas';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = await connectToDatabase();

  if (req.method === 'GET') {
    try {
      const products = await db.collection('products').find().toArray();
      res.status(200).json(products);
    } catch (error) {
      errorHandler(res, error);
    }
  } else if (req.method === 'POST') {
    try {
      validateRequest(req, productSchema);
      const { name, price, category } = req.body;
      const newProduct = await db.collection('products').insertOne({ name, price, category, created_at: new Date() });
      res.status(201).json(newProduct.ops[0]);
    } catch (error) {
      errorHandler(res, error);
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;

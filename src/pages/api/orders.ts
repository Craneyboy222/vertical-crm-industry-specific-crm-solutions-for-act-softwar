import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { errorHandler, validateRequest } from '../../utils/middleware';
import { orderSchema } from '../../validation/orderSchemas';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = await connectToDatabase();

  if (req.method === 'GET') {
    try {
      const orders = await db.collection('orders').find().toArray();
      res.status(200).json(orders);
    } catch (error) {
      errorHandler(res, error);
    }
  } else if (req.method === 'POST') {
    try {
      validateRequest(req, orderSchema);
      const { userId, productId, quantity } = req.body;
      const newOrder = await db.collection('orders').insertOne({ userId, productId, quantity, created_at: new Date() });
      res.status(201).json(newOrder.ops[0]);
    } catch (error) {
      errorHandler(res, error);
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;

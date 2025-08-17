import { NextApiRequest, NextApiResponse } from 'next';
import { getSession } from 'next-auth/client';
import { connectToDatabase } from '../../utils/db';
import { errorHandler, authorize } from '../../utils/middleware';

async function handler(req: NextApiRequest, res: NextApiResponse) {
  const session = await getSession({ req });
  const db = await connectToDatabase();

  if (!session) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  authorize(session, 'admin'); // Only admins have access

  if (req.method === 'GET') {
    try {
      const stats = await db.collection('statistics').find().toArray();
      res.status(200).json(stats);
    } catch (error) {
      errorHandler(res, error);
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

export default handler;

import cors from 'cors';
import { Express } from 'express';

export const corsMiddleware = (app: Express) => {
  app.use(cors({
    origin: 'https://your-allowed-origin.com',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));
};
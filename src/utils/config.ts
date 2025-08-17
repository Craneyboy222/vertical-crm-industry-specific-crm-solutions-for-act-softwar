import dotenv from 'dotenv';

dotenv.config();

export const config = {
  apiKey: process.env.API_KEY!,
  dbHost: process.env.DB_HOST!,
  dbUser: process.env.DB_USER!,
  dbPassword: process.env.DB_PASSWORD!,
};
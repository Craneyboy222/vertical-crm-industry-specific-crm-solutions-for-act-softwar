import dotenv from 'dotenv';
dotenv.config();
export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterprise_crm';
export const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID || 'yourawsaccesskey';
export const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY || 'yourawssecretkey';
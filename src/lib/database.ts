import { Pool } from 'pg';
import ConnectionPoolService from '../services/ConnectionPoolService';

export const getDatabasePool = (): Pool => {
  return ConnectionPoolService.getPool();
};

export const closeDatabasePool = async (): Promise<void> => {
  const pool = ConnectionPoolService.getPool();
  await pool.end();
  console.log('Database pool closed');
};

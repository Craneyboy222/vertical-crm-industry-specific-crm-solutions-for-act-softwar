import { executeQuery } from './database';
import { Logger } from './logger';

const runMigration = async (migrationScript: string) => {
  try {
    await executeQuery(migrationScript);
    Logger.info('Migration executed successfully');
  } catch (err) {
    Logger.error('Migration failed:', err);
    throw err;
  }
};

export { runMigration };
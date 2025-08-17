import { exec } from 'child_process';
import { Logger } from './logger';

const backupDatabase = async (backupPath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} -f ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      Logger.error('Backup failed:', stderr);
      throw error;
    } else {
      Logger.info('Backup completed successfully:', stdout);
    }
  });
};

export { backupDatabase };
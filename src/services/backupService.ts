import schedule from 'node-schedule';
import { exec } from 'child_process';
import { logger } from '../utils/logger';

export const backupService = {
  scheduleBackup() {
    schedule.scheduleJob('0 0 * * *', () => { // Every day at midnight
      exec('pg_dump mydatabase > backup.sql', (err, stdout, stderr) => {
        if (err) {
          logger.error('Backup failed', err);
        } else {
          logger.info('Backup completed successfully');
        }
      });
    });
  }
};

backupService.scheduleBackup();
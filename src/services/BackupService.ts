import { exec } from 'child_process';

class BackupService {
  async backupDatabase(): Promise<void> {
    exec('pg_dump your_database_name > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
        throw error;
      }
      console.log('Database backup completed:', stdout);
    });
  }

  async restoreDatabase(): Promise<void> {
    exec('psql your_database_name < backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error('Restore error:', error);
        throw error;
      }
      console.log('Database restore completed:', stdout);
    });
  }
}

export default BackupService;

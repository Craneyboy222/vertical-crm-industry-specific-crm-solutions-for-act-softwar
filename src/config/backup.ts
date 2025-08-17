/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Days to retain backups
  storageLocation: 's3://my-enterprise-app-backups',
  encryption: true, // Enable encryption for backups
  notificationEmail: 'admin@example.com'
};
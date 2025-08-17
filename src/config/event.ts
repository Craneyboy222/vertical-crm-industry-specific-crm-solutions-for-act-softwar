/* Event configuration */
export const EVENT_CONFIG = {
  eventTypes: ['login', 'logout', 'dataChange', 'error'],
  logEvents: true, // Log events in the monitoring system
  notification: {
    enableEmail: true,
    enableSMS: false,
    emailRecipients: ['admin@example.com']
  }
};
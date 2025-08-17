/* Connection pool configuration */
export const CONNECTION_POOL_CONFIG = {
  max: 20, // Maximum number of connections
  min: 5,  // Minimum number of connections
  idleTimeoutMillis: 30000, // Close idle clients after this period
  connectionTimeoutMillis: 2000, // Return an error after this many milliseconds if connection could not be established
  log: true // Enable logging for pool activities
};
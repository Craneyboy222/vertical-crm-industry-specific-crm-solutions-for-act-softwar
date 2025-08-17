import Redis from 'ioredis';
import { logger } from '../utils/logger';

const redis = new Redis();

export const cacheService = {
  async get(key: string) {
    try {
      return await redis.get(key);
    } catch (error) {
      logger.error('Error fetching from cache', error);
      throw new Error('Cache error');
    }
  },

  async set(key: string, value: string) {
    try {
      await redis.set(key, value);
    } catch (error) {
      logger.error('Error setting cache', error);
      throw new Error('Cache error');
    }
  }
};
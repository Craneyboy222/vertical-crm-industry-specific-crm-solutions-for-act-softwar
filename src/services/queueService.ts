import Queue from 'bull';
import { logger } from '../utils/logger';

const jobQueue = new Queue('jobs');

jobQueue.process(async (job) => {
  try {
    // Process job
    logger.info('Processing job', job.id);
  } catch (error) {
    logger.error('Error processing job', error);
  }
});

export const queueService = {
  async addJob(data: any) {
    try {
      await jobQueue.add(data);
      logger.info('Job added to the queue');
    } catch (error) {
      logger.error('Error adding job to queue', error);
      throw new Error('Queue error');
    }
  }
};
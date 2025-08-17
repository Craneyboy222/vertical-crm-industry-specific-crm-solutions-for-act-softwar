import { Queue } from 'bull';

const myQueue = new Queue('my-queue', 'redis://127.0.0.1:6379');

export const addJobToQueue = (data: any) => {
  myQueue.add(data);
};

export const processQueue = (processFunction: (job: any) => Promise<void>) => {
  myQueue.process(processFunction);
};
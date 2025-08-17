import AWS from 'aws-sdk';
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

const s3 = new AWS.S3();

export const fileService = {
  async uploadFile(req: Request, res: Response, next: NextFunction) {
    const { file } = req;
    const params = {
      Bucket: process.env.S3_BUCKET_NAME,
      Key: file.originalname,
      Body: file.buffer
    };
    try {
      const data = await s3.upload(params).promise();
      return res.status(200).json({ url: data.Location });
    } catch (error) {
      logger.error('Error uploading file', error);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }
};
import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadToS3 = async (bucket: string, key: string, body: Buffer) => {
  await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
};

export const deleteFromS3 = async (bucket: string, key: string) => {
  await s3.deleteObject({ Bucket: bucket, Key: key }).promise();
};
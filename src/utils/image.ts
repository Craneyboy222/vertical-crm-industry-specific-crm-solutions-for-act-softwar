import sharp from 'sharp';

export const resizeImage = async (buffer: Buffer, width: number, height: number) => {
  return sharp(buffer).resize(width, height).toBuffer();
};

export const convertImageFormat = async (buffer: Buffer, format: 'jpeg' | 'png' | 'webp') => {
  return sharp(buffer).toFormat(format).toBuffer();
};
import fs from 'fs';
import path from 'path';

export const uploadFile = (filePath: string, fileContent: Buffer) => {
  fs.writeFileSync(path.join(__dirname, filePath), fileContent);
};

export const deleteFile = (filePath: string) => {
  fs.unlinkSync(path.join(__dirname, filePath));
};
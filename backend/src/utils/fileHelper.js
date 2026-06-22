import fs from 'fs';
import path from 'path';

export const ensureDirExists = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

export const deleteFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
    return false;
  } catch {
    return false;
  }
};

export const getFileExtension = (filename) => {
  return path.extname(filename).toLowerCase().replace('.', '');
};

export const getFileSizeInKB = (filePath) => {
  try {
    const stats = fs.statSync(filePath);
    return Math.round(stats.size / 1024);
  } catch {
    return 0;
  }
};

export const isAllowedExtension = (filename, allowedExtensions = []) => {
  const ext = getFileExtension(filename);
  return allowedExtensions.includes(ext);
};

export default {
  ensureDirExists,
  deleteFile,
  getFileExtension,
  getFileSizeInKB,
  isAllowedExtension,
};
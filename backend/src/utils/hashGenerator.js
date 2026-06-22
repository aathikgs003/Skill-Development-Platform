import crypto from 'crypto';

export const generateSha256Hash = (data) => {
  return crypto.createHash('sha256').update(String(data)).digest('hex');
};

export const generateMd5Hash = (data) => {
  return crypto.createHash('md5').update(String(data)).digest('hex');
};

export const generateRandomToken = (bytes = 32) => {
  return crypto.randomBytes(bytes).toString('hex');
};

export const generateOtp = (length = 6) => {
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < length; i += 1) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  return otp;
};

export default {
  generateSha256Hash,
  generateMd5Hash,
  generateRandomToken,
  generateOtp,
};
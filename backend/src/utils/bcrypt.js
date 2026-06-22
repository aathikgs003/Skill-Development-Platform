import bcrypt from 'bcryptjs';
import env from '../config/env.js';

export const hashPassword = async (plainPassword) => {
  const salt = await bcrypt.genSalt(env.BCRYPT_SALT_ROUNDS);
  return await bcrypt.hash(plainPassword, salt);
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

export default {
  hashPassword,
  comparePassword,
};
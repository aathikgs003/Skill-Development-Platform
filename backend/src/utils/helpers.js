export const pick = (object, keys) => {
  if (!object) return {};
  return keys.reduce((obj, key) => {
    if (object[key] !== undefined) obj[key] = object[key];
    return obj;
  }, {});
};

export const omit = (object, keys) => {
  if (!object) return {};
  const result = { ...object };
  keys.forEach((key) => delete result[key]);
  return result;
};

export const isEmpty = (value) => {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string' && value.trim() === '') return true;
  if (Array.isArray(value) && value.length === 0) return true;
  if (typeof value === 'object' && Object.keys(value).length === 0) return true;
  return false;
};

export const cleanObject = (obj) => {
  const result = {};
  Object.keys(obj).forEach((key) => {
    if (!isEmpty(obj[key])) result[key] = obj[key];
  });
  return result;
};

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const safeJsonParse = (value, fallback = null) => {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
};

export const calculatePercentage = (value, total) => {
  if (!total || total === 0) return 0;
  return Math.round((value / total) * 100 * 100) / 100;
};

export default {
  pick,
  omit,
  isEmpty,
  cleanObject,
  sleep,
  safeJsonParse,
  calculatePercentage,
};
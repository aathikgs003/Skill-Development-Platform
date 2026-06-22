import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import hpp from 'hpp';

export const mongoSanitizeMiddleware = mongoSanitize();
export const xssMiddleware = xss();
export const hppMiddleware = hpp();

export default {
  mongoSanitizeMiddleware,
  xssMiddleware,
  hppMiddleware,
};
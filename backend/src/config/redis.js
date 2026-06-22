import Redis from 'ioredis';
import env from './env.js';
import logger from './logger.js';

let redis = null;

try {
  redis = new Redis({
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    password: env.REDIS_PASSWORD || undefined,
    lazyConnect: true,
  });

  redis.on('connect', () => logger.info('Redis connected'));
  redis.on('error', (err) => logger.error(`Redis error: ${err.message}`));
} catch (error) {
  logger.error(`Redis initialization failed: ${error.message}`);
}

export default redis;
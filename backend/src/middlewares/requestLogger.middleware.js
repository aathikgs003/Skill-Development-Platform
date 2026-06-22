import logger from '../config/logger.js';

const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - start;
    const log = `${req.method} ${req.originalUrl} ${res.statusCode} - ${durationMs}ms - IP: ${req.ip}`;
    if (res.statusCode >= 500) logger.error(log);
    else if (res.statusCode >= 400) logger.warn(log);
    else logger.info(log);
  });

  next();
};

export default requestLogger;
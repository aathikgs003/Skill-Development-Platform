import logger from '../config/logger.js';

const auditMiddleware = (action, module) => {
  return (req, res, next) => {
    const originalSend = res.send;

    res.send = function (body) {
      try {
        if (res.statusCode < 400) {
          const auditData = {
            userId: req.user?._id || null,
            action,
            module,
            method: req.method,
            url: req.originalUrl,
            ipAddress: req.ip,
            userAgent: req.headers['user-agent'],
            statusCode: res.statusCode,
            timestamp: new Date().toISOString(),
          };
          logger.info(`AUDIT: ${JSON.stringify(auditData)}`);
        }
      } catch (e) {
        logger.error(`Audit log error: ${e.message}`);
      }
      return originalSend.call(this, body);
    };

    next();
  };
};

export default auditMiddleware;
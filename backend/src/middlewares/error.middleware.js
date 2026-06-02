const env = require('../config/env');

/**
 * Global centralized Express error handler.
 * Catches all async exceptions and formats standard JSON envelopes.
 */
const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  console.error('API Server Exception:', err);

  return res.status(statusCode).json({
    success: false,
    message,
    stack: env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

module.exports = errorMiddleware;

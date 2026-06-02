const jwt = require('jsonwebtoken');
const env = require('../config/env');

/**
 * JWT Verification Middleware.
 * Decodes the Bearer token and mounts the user onto the request object.
 */
const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this resource. Missing token.',
    });
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this resource. Invalid or expired token.',
    });
  }
};

/**
 * Role authorization restriction middleware.
 */
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden. Role '${req.user.role}' does not have operational clearance.`,
      });
    }
    next();
  };
};

module.exports = {
  protect,
  restrictTo,
};

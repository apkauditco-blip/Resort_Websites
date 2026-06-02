// catchAsync.js
// Standard async wrapper to forward errors to central Express middleware
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = catchAsync;

/**
 * Payload validation middleware.
 * Validates request payload against Joi schemas.
 */
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
  });

  if (error) {
    const errorDetails = error.details.map((d) => d.message).join(', ');
    return res.status(400).json({
      success: false,
      message: `Payload Validation Failed: ${errorDetails}`,
    });
  }

  // Assign cleaned values back to req.body
  req.body = value;
  next();
};

module.exports = validate;

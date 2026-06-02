const Joi = require('joi');

const register = Joi.object({
  name: Joi.string().required().min(2).max(50),
  email: Joi.string().required().email(),
  password: Joi.string().required().min(6),
  role: Joi.string().valid('admin', 'staff', 'guest').default('admin'),
});

const login = Joi.object({
  email: Joi.string().required().email(),
  password: Joi.string().required(),
});

const refresh = Joi.object({
  refreshToken: Joi.string().required(),
});

module.exports = {
  register,
  login,
  refresh,
};

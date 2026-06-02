const Joi = require('joi');

const create = Joi.object({
  name: Joi.string().required().min(2).max(50),
  email: Joi.string().required().email(),
  phone: Joi.string().required().min(10).max(15),
  roomType: Joi.string().valid('villa', 'suite', 'cottage', 'general').required(),
  guests: Joi.number().integer().min(1).max(10).required(),
  checkIn: Joi.date().iso().required(),
  checkOut: Joi.date().iso().greater(Joi.ref('checkIn')).required(),
  message: Joi.string().allow('').max(500),
});

const updateStatus = Joi.object({
  status: Joi.string().valid('Confirmed', 'Pending', 'Inquired', 'Cancelled'),
  paymentStatus: Joi.string().valid('Paid', 'Pending', 'Failed'),
});

module.exports = {
  create,
  updateStatus,
};

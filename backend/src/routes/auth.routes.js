const express = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validation.middleware');
const authValidation = require('../validations/auth.validation');
const { protect } = require('../middlewares/auth.middleware');

const router = express.Router();

// Registration
router.post('/register', validate(authValidation.register), authController.register);

// Log In
router.post('/login', validate(authValidation.login), authController.login);

// Token Refresh
router.post('/refresh', validate(authValidation.refresh), authController.refresh);

// Log Out (Protected)
router.post('/logout', protect, authController.logout);

module.exports = router;

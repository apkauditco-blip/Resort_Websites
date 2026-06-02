// env.js
// Environment variable validation and export configuration
require('dotenv').config();

const env = {
  PORT: process.env.PORT || 5000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/azure_sands_resort',
  JWT_SECRET: process.env.JWT_SECRET || 'super_secret_key_for_azure_sands_resort_2026',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'super_refresh_secret_key_2026',
  JWT_ACCESS_EXPIRATION: '15m',  // Short lived access token
  JWT_REFRESH_EXPIRATION: '7d', // Long lived refresh token
  NODE_ENV: process.env.NODE_ENV || 'development',
};

module.exports = env;

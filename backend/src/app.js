// app.js
// Express application middleware setup and route registration.
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

// Set up middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Global API routes
app.use('/api', routes);

// Centralized error handling middleware
app.use(errorMiddleware);

module.exports = app;

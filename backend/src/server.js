// server.js
// Entrypoint for running the Express server and connecting to MongoDB.
const app = require('./app');
const mongoose = require('mongoose');
const env = require('./config/env');

const PORT = env.PORT || 5000;

mongoose
  .connect(env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Successfully connected to MongoDB Database.');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} in ${env.NODE_ENV} mode.`);
    });
  })
  .catch((err) => {
    console.error('Database connection error:', err);
    process.exit(1);
  });

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ['admin', 'staff', 'guest'],
      default: 'admin', // Default to admin for operations dashboard
    },
    refreshTokens: {
      type: [String], // Array to store multiple refresh tokens for multi-device support
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Method to strip passwords on JSON exports
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  delete user.refreshTokens;
  return user;
};

const User = mongoose.model('User', userSchema);

module.exports = User;

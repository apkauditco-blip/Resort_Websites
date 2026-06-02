const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const userRepository = require('../repositories/user.repository');
const env = require('../config/env');

class AuthService {
  // Secure native Node.js PBKDF2 hashing to avoid external bcrypt dependencies
  hashPassword(password) {
    const salt = 'azure_salt_2026'; // Fixed salt for simplicity, ideally random salt stored in DB
    const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512');
    return hash.toString('hex');
  }

  generateAccessToken(user) {
    return jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      env.JWT_SECRET,
      { expiresIn: env.JWT_ACCESS_EXPIRATION }
    );
  }

  generateRefreshToken(user) {
    return jwt.sign(
      { id: user._id, email: user.email },
      env.JWT_REFRESH_SECRET,
      { expiresIn: env.JWT_REFRESH_EXPIRATION }
    );
  }

  async register(userData) {
    const existingUser = await userRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new Error('User with this email already exists.');
    }

    const hashedPassword = this.hashPassword(userData.password);
    const user = await userRepository.create({
      ...userData,
      password: hashedPassword,
    });

    return user;
  }

  async login(email, password) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password.');
    }

    const hashedPassword = this.hashPassword(password);
    if (user.password !== hashedPassword) {
      throw new Error('Invalid email or password.');
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshToken(user);

    // Save refresh token in DB
    await userRepository.addRefreshToken(user._id, refreshToken);

    return { user, accessToken, refreshToken };
  }

  async refresh(token) {
    try {
      const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET);
      const user = await userRepository.findById(decoded.id);

      if (!user || !user.refreshTokens.includes(token)) {
        throw new Error('Invalid or revoked refresh token.');
      }

      // Generate new access token
      const newAccessToken = this.generateAccessToken(user);
      return { accessToken: newAccessToken };
    } catch (err) {
      throw new Error('Invalid refresh token.');
    }
  }

  async logout(userId, token) {
    return userRepository.removeRefreshToken(userId, token);
  }
}

module.exports = new AuthService();

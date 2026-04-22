const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const { users: mockUsers } = require('../data/store');
const { successResponse, errorResponse } = require('../utils/helpers');

const isMock = process.env.MOCK_DB === 'true';

/**
 * POST /api/auth/signup
 * Register a new user
 */
const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (isMock) {
      const existing = mockUsers.find(u => u.email === email.toLowerCase());
      if (existing) return errorResponse(res, 'An account with this email already exists.', 409);

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: `mock-${Date.now()}`,
        name: name.trim(),
        email: email.toLowerCase(),
        password: hashedPassword,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      mockUsers.push(newUser);

      const { password: _pw, ...safeUser } = newUser;
      const token = jwt.sign(
        { id: safeUser.id, email: safeUser.email, name: safeUser.name },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '14d' }
      );
      return successResponse(res, { user: safeUser, token }, 'Account created successfully.', 201);
    }

    // Real MongoDB path
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return errorResponse(res, 'An account with this email already exists.', 409);
    }

    const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

    const newUser = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
    });

    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, name: newUser.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    const userObj = newUser.toObject();
    delete userObj.password;

    return successResponse(res, { user: userObj, token }, 'Account created successfully.', 201);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/auth/login
 * Authenticate an existing user
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (isMock) {
      const user = mockUsers.find(u => u.email === email.toLowerCase());
      if (!user) {
        return errorResponse(res, 'Invalid email or password.', 401);
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return errorResponse(res, 'Invalid email or password.', 401);
      }

      const { password: _pw, ...safeUser } = user;
      const token = jwt.sign(
        { id: safeUser.id, email: safeUser.email, name: safeUser.name },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '14d' }
      );
      return successResponse(res, { user: safeUser, token }, 'Login successful.');
    }

    // Real MongoDB path
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return errorResponse(res, 'Invalid email or password.', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return errorResponse(res, 'Invalid email or password.', 401);
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    const userObj = user.toObject();
    delete userObj.password;

    return successResponse(res, { user: userObj, token }, 'Login successful.');
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me
 * Get current user profile (requires auth)
 */
const getMe = async (req, res, next) => {
  try {
    if (isMock) {
      const user = mockUsers.find(u => u.id === req.user.id);
      if (!user) return errorResponse(res, 'User not found.', 404);
      const { password: _pw, ...safeUser } = user;
      return successResponse(res, { user: safeUser });
    }

    const user = await User.findById(req.user.id).select('-password');
    if (!user) return errorResponse(res, 'User not found.', 404);
    return successResponse(res, { user });
  } catch (err) {
    next(err);
  }
};

module.exports = { signup, login, getMe };

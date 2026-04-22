/**
 * Input Validation Middleware
 * Validates request body fields and returns 400 with details if invalid
 */

/**
 * Validate signup input
 */
const validateSignup = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2)
    errors.push('Name must be at least 2 characters.');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.push('A valid email is required.');

  if (!password || password.length < 6)
    errors.push('Password must be at least 6 characters.');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  next();
};

/**
 * Validate login input
 */
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email) errors.push('Email is required.');
  if (!password) errors.push('Password is required.');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  next();
};

/**
 * Validate booking creation
 */
const validateBooking = (req, res, next) => {
  const { flightId, passengers } = req.body;
  const errors = [];

  if (!flightId) errors.push('flightId is required.');

  if (!passengers || !Number.isInteger(passengers) || passengers < 1 || passengers > 9)
    errors.push('passengers must be an integer between 1 and 9.');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  next();
};

module.exports = { validateSignup, validateLogin, validateBooking };

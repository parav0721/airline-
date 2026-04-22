const express = require('express');
const router = express.Router();
const { signup, login, getMe } = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');

// POST /auth/signup
router.post('/signup', validateSignup, signup);

// POST /auth/login
router.post('/login', validateLogin, login);

// GET /auth/me  (protected)
router.get('/me', authenticate, getMe);

module.exports = router;

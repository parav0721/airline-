require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const authRoutes    = require('./src/routes/authRoutes');
const flightRoutes  = require('./src/routes/flightRoutes');
const bookingRoutes = require('./src/routes/bookingRoutes');
const { authenticate } = require('./src/middleware/auth');
const generalBookingController = require('./src/controllers/generalBookingController');
const { errorHandler, notFound } = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

/* ──────────────────────────────────────────
   SECURITY MIDDLEWARE
────────────────────────────────────────── */
app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

/* ──────────────────────────────────────────
   RATE LIMITING — 200 requests / 15 min per IP
────────────────────────────────────────── */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});
app.use('/api', limiter);

/* ──────────────────────────────────────────
   BODY PARSING
────────────────────────────────────────── */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ──────────────────────────────────────────
   HEALTH CHECK
────────────────────────────────────────── */
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'AeroBooking API is running ✈️',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    db: process.env.MOCK_DB === 'true' ? 'MOCK (in-memory)' : 'MongoDB Atlas',
  });
});

/* ──────────────────────────────────────────
   API ROUTES
────────────────────────────────────────── */
app.use('/api/auth',     authRoutes);
app.use('/api/flights',  flightRoutes);
app.use('/api/bookings', bookingRoutes);

// General Bookings (Hotels, Trains, Homestays)
app.post('/api/general-bookings',     authenticate, generalBookingController.createGeneralBooking);
app.get('/api/general-bookings/my',   authenticate, generalBookingController.getMyGeneralBookings);
app.delete('/api/general-bookings/:id', authenticate, generalBookingController.cancelGeneralBooking);

/* ──────────────────────────────────────────
   ERROR HANDLING
────────────────────────────────────────── */
app.use(notFound);
app.use(errorHandler);

/* ──────────────────────────────────────────
   START SERVER
────────────────────────────────────────── */
const initServer = async () => {
  try {
    if (process.env.MOCK_DB === 'true') {
      console.log('⚠️  Running in MOCK Mode (in-memory store, no MongoDB needed)');
    } else {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('✅ MongoDB Connected');
    }

    app.listen(PORT, () => {
      console.log(`\n✈️  AeroBooking Backend running on http://localhost:${PORT}`);
      console.log(`📋  Health:    http://localhost:${PORT}/health`);
      console.log(`🔐  Auth:      http://localhost:${PORT}/api/auth`);
      console.log(`✈️  Flights:   http://localhost:${PORT}/api/flights`);
      console.log(`📦  Bookings:  http://localhost:${PORT}/api/bookings\n`);
    });
  } catch (err) {
    console.error(`❌ Failed to initialize app: ${err.message}`);
    if (err.message.includes('whitelist') || err.message.includes('connect')) {
      console.warn('💡 Tip: MongoDB connection failed. Set MOCK_DB=true in .env to run without DB.');
    }
    process.exit(1);
  }
};

initServer();

const express = require('express');
const router = express.Router();
const { getAllFlights, searchFlights, getFlightById } = require('../controllers/flightController');

// GET /flights?page=1&limit=10&sortBy=price&order=asc
router.get('/', getAllFlights);

// GET /flights/search?from=Delhi&to=Mumbai&date=2026-03-28&passengers=1
router.get('/search', searchFlights);

// GET /flights/:id
router.get('/:id', getFlightById);

module.exports = router;

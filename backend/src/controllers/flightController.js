const Flight = require('../../models/Flight');
const { flights: mockFlights } = require('../data/store');
const { successResponse, errorResponse, paginate, sortFlights } = require('../utils/helpers');

const isMock = process.env.MOCK_DB === 'true';

/**
 * GET /api/flights
 * Returns all flights with optional pagination and sorting
 */
const getAllFlights = async (req, res, next) => {
  try {
    const { page = 1, limit = 100, sortBy = 'price', order = 'asc', minPrice, maxPrice, from, to } = req.query;

    if (isMock) {
      let results = [...mockFlights];
      
      if (from) {
        results = results.filter(f => 
          f.from.toLowerCase().includes(from.toLowerCase()) || 
          f.fromCode.toLowerCase() === from.toLowerCase()
        );
      }
      if (to) {
        results = results.filter(f => 
          f.to.toLowerCase().includes(to.toLowerCase()) || 
          f.toCode.toLowerCase() === to.toLowerCase()
        );
      }
      if (minPrice) results = results.filter(f => f.price >= parseInt(minPrice));
      if (maxPrice) results = results.filter(f => f.price <= parseInt(maxPrice));

      const sorted = sortFlights(results, sortBy, order);
      const result = paginate(sorted, page, limit === 'all' ? results.length : parseInt(limit));
      return successResponse(res, result);
    }

    const query = {};
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }

    const sortOptions = {};
    sortOptions[sortBy] = order === 'desc' ? -1 : 1;

    const findQuery = Flight.find(query).sort(sortOptions);
    
    if (limit !== 'all') {
      findQuery.skip((page - 1) * parseInt(limit)).limit(parseInt(limit));
    }

    const flights = await findQuery;
    const total = await Flight.countDocuments(query);

    return successResponse(res, {
      data: flights,
      pagination: { total, page: parseInt(page), limit: limit === 'all' ? total : parseInt(limit) },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/flights/search
 * Search flights by from, to, date, passengers, filters
 */
const searchFlights = async (req, res, next) => {
  try {
    const { 
      from, to, date, 
      passengers = 1, 
      sortBy = 'price', 
      order = 'asc', 
      page = 1, 
      limit = 100,
      minPrice,
      maxPrice,
      stops
    } = req.query;

    if (!from || !to) {
      return errorResponse(res, 'Both "from" and "to" are required query parameters.', 400);
    }

    if (isMock) {
      const results = mockFlights.filter(f => {
        const fromMatch =
          f.from.toLowerCase().includes(from.toLowerCase()) ||
          f.fromCode.toLowerCase() === from.toLowerCase();
        const toMatch =
          f.to.toLowerCase().includes(to.toLowerCase()) ||
          f.toCode.toLowerCase() === to.toLowerCase();
        
        // Exact date match if provided, otherwise matches all
        const dateMatch = date ? f.date === date : true;
        const passengerMatch = f.seatsAvailable >= parseInt(passengers);
        const priceMatch = (!minPrice || f.price >= parseInt(minPrice)) && 
                          (!maxPrice || f.price <= parseInt(maxPrice));
        const stopMatch = stops !== undefined ? f.stops <= parseInt(stops) : true;

        return fromMatch && toMatch && dateMatch && passengerMatch && priceMatch && stopMatch;
      });

      const sorted = sortFlights(results, sortBy, order);
      const result = paginate(sorted, page, limit === 'all' ? results.length : parseInt(limit));
      return successResponse(res, result, `Found ${results.length} flight(s).`);
    }

    // Real MongoDB query
    const query = {
      $or: [
        { from: { $regex: from, $options: 'i' } },
        { fromCode: from.toUpperCase() },
      ],
      $and: [
        {
          $or: [
            { to: { $regex: to, $options: 'i' } },
            { toCode: to.toUpperCase() },
          ],
        },
      ],
      seatsAvailable: { $gte: parseInt(passengers) },
    };

    if (date) {
      query.date = date;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }

    if (stops !== undefined) {
      query.stops = { $lte: parseInt(stops) };
    }

    const sortOptions = {};
    sortOptions[sortBy] = order === 'desc' ? -1 : 1;

    const findQuery = Flight.find(query).sort(sortOptions);
    
    if (limit !== 'all') {
      findQuery.skip((parseInt(page) - 1) * parseInt(limit)).limit(parseInt(limit));
    }

    const flights = await findQuery;
    const total = await Flight.countDocuments(query);

    return successResponse(
      res,
      { 
        data: flights, 
        pagination: { total, page: parseInt(page), limit: limit === 'all' ? total : parseInt(limit) } 
      },
      `Found ${flights.length} flight(s).`
    );
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/flights/:id
 * Get a single flight by ID
 */
const getFlightById = async (req, res, next) => {
  try {
    if (isMock) {
      const flight = mockFlights.find(f => f.id === req.params.id);
      if (!flight) return errorResponse(res, 'Flight not found.', 404);
      return successResponse(res, { flight });
    }

    const flight = await Flight.findById(req.params.id);
    if (!flight) return errorResponse(res, 'Flight not found.', 404);
    return successResponse(res, { flight });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllFlights, searchFlights, getFlightById };

const { v4: uuidv4 } = require('uuid');

/** Generate a unique ID */
const generateId = () => uuidv4();

/**
 * Parse HH:MM time string to total minutes from midnight
 */
const timeToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

/**
 * Format minutes to HH:MM
 */
const minutesToTime = (mins) => {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

/**
 * Standard success response
 */
const successResponse = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Standard error response
 */
const errorResponse = (res, message = 'Error', statusCode = 400) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

/**
 * Paginate an array
 */
const paginate = (array, page = 1, limit = 10) => {
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const total = array.length;

  return {
    data: array.slice(startIndex, endIndex),
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalItems: total,
      itemsPerPage: limitNum,
      hasNextPage: endIndex < total,
      hasPrevPage: pageNum > 1,
    },
  };
};

/**
 * Sort flights by field
 */
const sortFlights = (flights, sortBy = 'price', order = 'asc') => {
  return [...flights].sort((a, b) => {
    let valA = a[sortBy];
    let valB = b[sortBy];
    if (sortBy === 'departureTime') {
      valA = timeToMinutes(valA);
      valB = timeToMinutes(valB);
    }
    if (order === 'desc') return valB - valA;
    return valA - valB;
  });
};

module.exports = { generateId, timeToMinutes, successResponse, errorResponse, paginate, sortFlights };

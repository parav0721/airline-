const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const mongoose = require('mongoose');
const Flight = require('../../models/Flight');

/* ── helper: YYYY-MM-DD n days from today ── */
const futureDate = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

const flightData = [
  { airline: 'IndiGo',             flightNumber: '6E-204',  from: 'Delhi',     fromCode: 'DEL', to: 'Mumbai',    toCode: 'BOM', departureTime: '06:00', arrivalTime: '08:10', duration: '2h 10m', date: futureDate(1),  price: 4299,  seatsAvailable: 45, class: 'Economy',  stops: 0 },
  { airline: 'Air India',          flightNumber: 'AI-657',  from: 'Delhi',     fromCode: 'DEL', to: 'Mumbai',    toCode: 'BOM', departureTime: '09:15', arrivalTime: '11:30', duration: '2h 15m', date: futureDate(1),  price: 5899,  seatsAvailable: 20, class: 'Economy',  stops: 0 },
  { airline: 'Vistara',            flightNumber: 'UK-995',  from: 'Delhi',     fromCode: 'DEL', to: 'Mumbai',    toCode: 'BOM', departureTime: '14:00', arrivalTime: '16:05', duration: '2h 05m', date: futureDate(2),  price: 7599,  seatsAvailable: 12, class: 'Business', stops: 0 },
  { airline: 'SpiceJet',           flightNumber: 'SG-8169', from: 'Mumbai',    fromCode: 'BOM', to: 'Bengaluru', toCode: 'BLR', departureTime: '07:30', arrivalTime: '09:15', duration: '1h 45m', date: futureDate(1),  price: 3199,  seatsAvailable: 60, class: 'Economy',  stops: 0 },
  { airline: 'IndiGo',             flightNumber: '6E-501',  from: 'Bengaluru', fromCode: 'BLR', to: 'Chennai',   toCode: 'MAA', departureTime: '11:00', arrivalTime: '12:10', duration: '1h 10m', date: futureDate(3),  price: 2499,  seatsAvailable: 80, class: 'Economy',  stops: 0 },
  { airline: 'Air India',          flightNumber: 'AI-301',  from: 'Delhi',     fromCode: 'DEL', to: 'Dubai',     toCode: 'DXB', departureTime: '03:30', arrivalTime: '06:00', duration: '3h 30m', date: futureDate(4),  price: 18500, seatsAvailable: 30, class: 'Economy',  stops: 0 },
  { airline: 'Emirates',           flightNumber: 'EK-514',  from: 'Mumbai',    fromCode: 'BOM', to: 'Dubai',     toCode: 'DXB', departureTime: '15:20', arrivalTime: '17:50', duration: '3h 30m', date: futureDate(2),  price: 22400, seatsAvailable: 18, class: 'Economy',  stops: 0 },
  { airline: 'Singapore Airlines', flightNumber: 'SQ-404',  from: 'Delhi',     fromCode: 'DEL', to: 'Singapore', toCode: 'SIN', departureTime: '23:55', arrivalTime: '09:30', duration: '5h 35m', date: futureDate(5),  price: 28900, seatsAvailable: 25, class: 'Economy',  stops: 0 },
  { airline: 'IndiGo',             flightNumber: '6E-102',  from: 'Kolkata',   fromCode: 'CCU', to: 'Delhi',     toCode: 'DEL', departureTime: '08:00', arrivalTime: '10:30', duration: '2h 30m', date: futureDate(1),  price: 5100,  seatsAvailable: 50, class: 'Economy',  stops: 0 },
  { airline: 'GoAir',              flightNumber: 'G8-221',  from: 'Hyderabad', fromCode: 'HYD', to: 'Goa',       toCode: 'GOI', departureTime: '12:40', arrivalTime: '14:20', duration: '1h 40m', date: futureDate(7),  price: 3800,  seatsAvailable: 35, class: 'Economy',  stops: 0 },
  { airline: 'AirAsia',            flightNumber: 'I5-760',  from: 'Mumbai',    fromCode: 'BOM', to: 'Delhi',     toCode: 'DEL', departureTime: '10:00', arrivalTime: '12:15', duration: '2h 15m', date: futureDate(2),  price: 3599,  seatsAvailable: 55, class: 'Economy',  stops: 0 },
  { airline: 'Vistara',            flightNumber: 'UK-811',  from: 'Chennai',   fromCode: 'MAA', to: 'Delhi',     toCode: 'DEL', departureTime: '17:30', arrivalTime: '20:45', duration: '3h 15m', date: futureDate(3),  price: 6200,  seatsAvailable: 22, class: 'Business', stops: 0 },
];

const seedFlights = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error('❌ MONGO_URI not found in .env');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Flight.deleteMany();
    console.log('🗑  Old flights cleared');

    await Flight.insertMany(flightData);
    console.log(`✈️  Seeded ${flightData.length} flights successfully!`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seedFlights();

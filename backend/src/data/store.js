const { v4: uuidv4 } = require('uuid');

/* ============================================================
   IN-MEMORY DATA STORE — ultra-realistic global database
   - image field added for airline logos
   - 6 flights per route guaranteed
   ============================================================ */

const futureDate = (daysFromNow) => {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
};

const users = [];

const domesticAirlines = [
  { name: 'IndiGo', code: '6E', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/IndiGo_Airlines_logo.svg/2560px-IndiGo_Airlines_logo.svg.png' },
  { name: 'Air India', code: 'AI', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Air_India_Logo.svg/1024px-Air_India_Logo.svg.png' },
  { name: 'Vistara', code: 'UK', image: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Vistara_logo.svg/1200px-Vistara_logo.svg.png' },
  { name: 'SpiceJet', code: 'SG', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/SpiceJet_logo.svg/2560px-SpiceJet_logo.svg.png' },
  { name: 'AirAsia India', code: 'I5', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/AirAsia_Logo.svg/1200px-AirAsia_Logo.svg.png' }
];

const intlAirlines = [
  { name: 'Emirates', code: 'EK', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/1200px-Emirates_logo.svg.png' },
  { name: 'Qatar Airways', code: 'QR', image: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Qatar_Airways_Logo.svg/1200px-Qatar_Airways_Logo.svg.png' },
  { name: 'Singapore Airlines', code: 'SQ', image: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/Singapore_Airlines_Logo_2.svg/1200px-Singapore_Airlines_Logo_2.svg.png' },
  { name: 'British Airways', code: 'BA', image: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/30/British_Airways_Logo.svg/1200px-British_Airways_Logo.svg.png' },
  { name: 'Lufthansa', code: 'LH', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Lufthansa_Logo_2018.svg/1200px-Lufthansa_Logo_2018.svg.png' }
];

const cities = [
  { name: 'Delhi', code: 'DEL', country: 'India' }, { name: 'Mumbai', code: 'BOM', country: 'India' },
  { name: 'Bengaluru', code: 'BLR', country: 'India' }, { name: 'Hyderabad', code: 'HYD', country: 'India' },
  { name: 'Chennai', code: 'MAA', country: 'India' }, { name: 'Kolkata', code: 'CCU', country: 'India' },
  { name: 'London', code: 'LHR', country: 'UK' }, { name: 'New York', code: 'JFK', country: 'USA' },
  { name: 'Dubai', code: 'DXB', country: 'UAE' }, { name: 'Singapore', code: 'SIN', country: 'Singapore' }
];

const calculateArrival = (departureTime, durationHours) => {
  const [h, m] = departureTime.split(':').map(Number);
  let totalMinutes = h * 60 + m + durationHours * 60;
  const arrivalH = String(Math.floor((totalMinutes / 60) % 24)).padStart(2, '0');
  const arrivalM = String(Math.round(totalMinutes % 60)).padStart(2, '0');
  return { arrivalTime: `${arrivalH}:${arrivalM}`, duration: `${Math.floor(durationHours)}h ${Math.round((durationHours % 1) * 60)}m` };
};

const flights = [];

for (let d = 0; d < 14; d++) {
  const dateStr = futureDate(d);
  cities.forEach(fromCity => {
    cities.forEach(toCity => {
      if (fromCity.code === toCity.code) return;
      const isDomestic = fromCity.country === 'India' && toCity.country === 'India';
      const availableAirlines = isDomestic ? domesticAirlines : [...domesticAirlines, ...intlAirlines];
      
      for (let i = 0; i < 6; i++) {
        const airline = availableAirlines[i % availableAirlines.length];
        const depH = String(Math.floor((24 / 6) * i + Math.random() * 3) % 24).padStart(2, '0');
        const depM = ['00', '15', '30', '45'][Math.floor(Math.random() * 4)];
        const depTime = `${depH}:${depM}`;
        let duration = isDomestic ? 1.5 + Math.random() * 1.5 : 8 + Math.random() * 10;
        let basePrice = isDomestic ? 3500 + Math.random() * 6000 : 45000 + Math.random() * 70000;
        const { arrivalTime, duration: durationStr } = calculateArrival(depTime, duration);

        flights.push({
          id: uuidv4(),
          airline: airline.name,
          image: airline.image, // New field as requested
          flightNumber: `${airline.code}${Math.floor(100 + Math.random() * 899)}`,
          from: fromCity.name,
          fromCode: fromCity.code,
          fromCountry: fromCity.country,
          to: toCity.name,
          toCode: toCity.code,
          toCountry: toCity.country,
          departureTime: depTime,
          arrivalTime,
          duration: durationStr,
          date: dateStr,
          price: Math.floor(basePrice),
          seatsAvailable: Math.floor(20 + Math.random() * 81),
          class: Math.random() > 0.8 ? 'Business' : 'Economy',
          stops: isDomestic ? 0 : (Math.random() > 0.6 ? 1 : 0)
        });
      }
    });
  });
}

const bookings = [];
const generalBookings = [];

module.exports = { users, flights, bookings, generalBookings };

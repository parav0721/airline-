import React from 'react';
import { Plane, Clock, MapPin, DollarSign } from 'lucide-react';

/**
 * FlightCard component – displays summary info for a single flight.
 * Props:
 *   flight    – flight object
 *   onBook    – callback(flight) when "Book Now" clicked
 */
const FlightCard = ({ flight, onBook }) => {
  const {
    flightName,
    from,
    to,
    departureTime,
    arrivalTime,
    duration,
    basePrice,
    distance,
  } = flight;

  return (
    <div className="flight-card">
      {/* Card top gradient strip */}
      <div className="flight-card-header">
        <div className="flight-card-name">
          <Plane size={16} className="fc-plane-icon" />
          <span>{flightName}</span>
        </div>
        <div className="flight-card-distance">
          <MapPin size={12} />
          <span>{distance}</span>
        </div>
      </div>

      {/* Route */}
      <div className="flight-card-route">
        <div className="fc-station">
          <span className="fc-time">{departureTime}</span>
          <span className="fc-city">{from}</span>
        </div>

        <div className="fc-mid">
          <div className="fc-duration-label">{duration}</div>
          <div className="fc-line">
            <div className="fc-line-dot left" />
            <div className="fc-line-dot right" />
          </div>
          <div className="fc-direct">Non-stop</div>
        </div>

        <div className="fc-station right">
          <span className="fc-time">{arrivalTime}</span>
          <span className="fc-city">{to}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flight-card-footer">
        <div className="fc-price-wrap">
          <span className="fc-price-label">Base Price</span>
          <span className="fc-price">₹{basePrice.toLocaleString('en-IN')}</span>
        </div>
        <button
          className="fc-book-btn"
          onClick={() => onBook(flight)}
          id={`book-${flight.id}`}
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default FlightCard;

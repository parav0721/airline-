import React, { useState, useEffect } from 'react';
import { X, Plane, MapPin, Calendar, Tag, Armchair, Clock } from 'lucide-react';
import { FARE_TYPES, calculatePrice } from '../utils/priceCalculator';
import { generateSeat } from '../utils/seatGenerator';

/**
 * BookingModal – full booking form popped over a flight card.
 * Props:
 *   flight   – flight object to book
 *   onClose  – called when modal dismissed
 *   onConfirm(bookingData) – called when user confirms booking
 */
const BookingModal = ({ flight, onClose, onConfirm }) => {
  const [fareType, setFareType] = useState('Regular');
  const [date, setDate] = useState('');
  const [seat] = useState(() => generateSeat());

  const { originalPrice, discountedPrice, discountPercent } = calculatePrice(flight.basePrice, fareType);

  // Prevent background scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const today = new Date().toISOString().split('T')[0];

  const handleConfirm = () => {
    if (!date) {
      alert('Please select a travel date.');
      return;
    }
    const booking = {
      id: `BK-${Date.now()}`,
      flightName: flight.flightName,
      from: flight.from,
      to: flight.to,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      distance: flight.distance,
      date,
      seatNumber: seat,
      fareType,
      originalPrice,
      discountedPrice,
    };
    onConfirm(booking);
  };

  return (
    <div className="modal-overlay bm-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bm-modal" role="dialog" aria-modal="true">
        {/* Header */}
        <div className="bm-header">
          <div className="bm-header-title">
            <Plane size={20} className="bm-header-icon" />
            <span>Confirm Your Booking</span>
          </div>
          <button className="bm-close-btn" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Flight info strip */}
        <div className="bm-flight-strip">
          <div className="bm-route-block">
            <span className="bm-city">{flight.from}</span>
            <div className="bm-route-line">
              <div className="bm-route-dot" />
              <div className="bm-route-dashes" />
              <Plane size={16} className="bm-route-plane" />
              <div className="bm-route-dashes" />
              <div className="bm-route-dot" />
            </div>
            <span className="bm-city">{flight.to}</span>
          </div>
          <div className="bm-flight-meta">
            <span className="bm-flight-name">{flight.flightName}</span>
            <span className="bm-duration">{flight.departureTime} → {flight.arrivalTime} · {flight.duration}</span>
          </div>
        </div>

        <div className="bm-body">
          {/* Info grid */}
          <div className="bm-info-grid">
            <div className="bm-info-item">
              <MapPin size={14} className="bm-info-icon" />
              <div>
                <div className="bm-info-label">Distance</div>
                <div className="bm-info-value">{flight.distance}</div>
              </div>
            </div>
            <div className="bm-info-item">
              <Armchair size={14} className="bm-info-icon" />
              <div>
                <div className="bm-info-label">Seat</div>
                <div className="bm-info-value">{seat}</div>
              </div>
            </div>
            <div className="bm-info-item">
              <Clock size={14} className="bm-info-icon" />
              <div>
                <div className="bm-info-label">Departure</div>
                <div className="bm-info-value">{flight.departureTime}</div>
              </div>
            </div>
            <div className="bm-info-item">
              <Clock size={14} className="bm-info-icon" />
              <div>
                <div className="bm-info-label">Arrival</div>
                <div className="bm-info-value">{flight.arrivalTime}</div>
              </div>
            </div>
          </div>

          {/* Date picker */}
          <div className="bm-field-group">
            <label className="bm-label">
              <Calendar size={14} /> Travel Date
            </label>
            <input
              type="date"
              className="bm-date-input"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              id="bm-date"
            />
          </div>

          {/* Fare type */}
          <div className="bm-field-group">
            <label className="bm-label">
              <Tag size={14} /> Fare Type
            </label>
            <div className="bm-fare-grid">
              {Object.entries(FARE_TYPES).map(([type, pct]) => (
                <button
                  key={type}
                  className={`bm-fare-btn ${fareType === type ? 'active' : ''}`}
                  onClick={() => setFareType(type)}
                  id={`fare-${type.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <span className="bm-fare-name">{type}</span>
                  {pct > 0 && <span className="bm-fare-disc">{pct}% off</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Price summary */}
          <div className="bm-price-box">
            <div className="bm-price-row">
              <span className="bm-price-label">Original Price</span>
              {discountPercent > 0
                ? <span className="bm-price-strike">₹{originalPrice.toLocaleString('en-IN')}</span>
                : <span className="bm-price-original">₹{originalPrice.toLocaleString('en-IN')}</span>
              }
            </div>
            {discountPercent > 0 && (
              <div className="bm-price-row">
                <span className="bm-price-label">Discount ({discountPercent}%)</span>
                <span className="bm-price-saving">
                  −₹{(originalPrice - discountedPrice).toLocaleString('en-IN')}
                </span>
              </div>
            )}
            <div className="bm-price-divider" />
            <div className="bm-price-row total">
              <span>Total Payable</span>
              <span className="bm-price-final">₹{discountedPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bm-footer">
          <button className="bm-cancel-btn" onClick={onClose} id="bm-cancel">
            Cancel
          </button>
          <button className="bm-confirm-btn" onClick={handleConfirm} id="bm-confirm">
            <Plane size={16} />
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;

/* -------------------------------------------------------
   Shared Booking Modal used by Hotels, Homestays, Trains
   ------------------------------------------------------- */
import React, { useState, useEffect } from 'react';
import { X, Calendar, Tag, CheckCircle } from 'lucide-react';
import { FARE_TYPES, calculatePrice } from '../utils/priceCalculator';
import { generateSeat } from '../utils/seatGenerator';

const ROOM_TYPES = ['Standard', 'Deluxe', 'Suite', 'Presidential'];

/**
 * Universal booking modal for Hotels / Homestays / Trains.
 * type: 'hotel' | 'homestay' | 'train'
 */
const UniversalBookingModal = ({ item, type, onClose, onConfirm }) => {
  const [fareType, setFareType]   = useState('Regular');
  const [date, setDate]           = useState('');
  const [roomType, setRoomType]   = useState('Standard');
  const [nights, setNights]       = useState(1);
  const [confirmed, setConfirmed] = useState(false);
  const [booking, setBooking]     = useState(null);

  const seat = generateSeat();
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const basePrice = type === 'hotel' || type === 'homestay'
    ? item.price * (type === 'hotel' ? nights : nights)
    : item.price;

  const { originalPrice, discountedPrice, discountPercent } = calculatePrice(basePrice, fareType);

  const handleConfirm = async () => {
    if (!date) { alert('Please select a date.'); return; }
    
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to book.');
      return;
    }

    try {
      const payload = {
        type,
        name: item.name || item.trainName || item.title,
        date,
        fareType,
        price: discountedPrice,
        city: item.city || null,
        from: item.from || null,
        to: item.to   || null,
        roomType: (type === 'hotel' || type === 'homestay') ? roomType : null,
        nights:   (type === 'hotel' || type === 'homestay') ? nights : null,
        seatNumber: (type === 'train') ? seat : null,
      };

      const res = await fetch('http://localhost:5000/api/general-bookings', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      if (data.success) {
        setBooking(data.data.booking);
        setConfirmed(true);
        onConfirm?.(data.data.booking);
      } else {
        alert(data.message || 'Booking failed.');
      }
    } catch (err) {
      console.error('Booking error:', err);
      alert('Connection error. Is the server running?');
    }
  };

  if (confirmed && booking) {
    return (
      <div className="modal-overlay bm-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="bm-modal" style={{ maxWidth: 440 }}>
          <div className="ubm-success">
            <CheckCircle size={52} color="#22c55e" />
            <h2>Booking Confirmed!</h2>
            <p className="ubm-success-sub">Your booking has been saved.</p>
            <div className="ubm-confirm-details">
              <div className="ubm-cd-row"><span>Name</span><strong>{booking.name}</strong></div>
              <div className="ubm-cd-row"><span>Type</span><strong style={{ textTransform:'capitalize' }}>{booking.type}</strong></div>
              <div className="ubm-cd-row"><span>Date</span><strong>{booking.date}</strong></div>
              {booking.seatNumber && <div className="ubm-cd-row"><span>Seat</span><strong>{booking.seatNumber}</strong></div>}
              {booking.roomType   && <div className="ubm-cd-row"><span>Room</span><strong>{booking.roomType}</strong></div>}
              {booking.nights     && <div className="ubm-cd-row"><span>Nights</span><strong>{booking.nights}</strong></div>}
              <div className="ubm-cd-row"><span>Fare Type</span><strong>{booking.fareType}</strong></div>
              <div className="ubm-cd-row"><span>Price</span><strong style={{ color:'#008cff', fontSize:'18px' }}>₹{booking.discountedPrice?.toLocaleString('en-IN')}</strong></div>
            </div>
            <button className="bm-confirm-btn" style={{ marginTop: 20, width:'100%', justifyContent:'center' }} onClick={onClose}>Done</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay bm-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bm-modal">
        {/* Header */}
        <div className="bm-header">
          <div className="bm-header-title">
            <span style={{ textTransform:'capitalize' }}>{type} Booking</span>
          </div>
          <button className="bm-close-btn" onClick={onClose}><X size={18}/></button>
        </div>

        {/* Item name strip */}
        <div className="ubm-strip">
          <div className="ubm-item-name">{item.name || item.title}</div>
          {item.city && <div className="ubm-item-city">📍 {item.city}</div>}
          {item.from && <div className="ubm-item-city">{item.from} → {item.to}</div>}
        </div>

        <div className="bm-body">
          {/* Date */}
          <div className="bm-field-group">
            <label className="bm-label"><Calendar size={13}/> {type === 'train' ? 'Travel Date' : 'Check-in Date'}</label>
            <input type="date" className="bm-date-input" min={today} value={date} onChange={e => setDate(e.target.value)} />
          </div>

          {/* Nights slider for hotel/homestay */}
          {(type === 'hotel' || type === 'homestay') && (
            <div className="bm-field-group">
              <label className="bm-label">Nights: <strong style={{ color:'#008cff', marginLeft:6 }}>{nights}</strong></label>
              <input type="range" min={1} max={14} value={nights} onChange={e => setNights(+e.target.value)}
                style={{ width:'100%', accentColor:'#008cff' }} />
            </div>
          )}

          {/* Room type for hotel/homestay */}
          {(type === 'hotel' || type === 'homestay') && (
            <div className="bm-field-group">
              <label className="bm-label">Room Type</label>
              <div className="bm-fare-grid">
                {ROOM_TYPES.map(r => (
                  <button key={r} className={`bm-fare-btn ${roomType === r ? 'active' : ''}`} onClick={() => setRoomType(r)}>
                    <span className="bm-fare-name">{r}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Fare type */}
          <div className="bm-field-group">
            <label className="bm-label"><Tag size={13}/> Fare Type</label>
            <div className="bm-fare-grid" style={{ gridTemplateColumns:'1fr 1fr 1fr' }}>
              {Object.entries(FARE_TYPES).map(([t, pct]) => (
                <button key={t} className={`bm-fare-btn ${fareType === t ? 'active' : ''}`} onClick={() => setFareType(t)}>
                  <span className="bm-fare-name" style={{ fontSize:11 }}>{t}</span>
                  {pct > 0 && <span className="bm-fare-disc">{pct}% off</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Price summary */}
          <div className="bm-price-box">
            <div className="bm-price-row">
              <span>Base Price{type !== 'train' ? ` × ${nights} night${nights>1?'s':''}` : ''}</span>
              {discountPercent > 0
                ? <span className="bm-price-strike">₹{originalPrice.toLocaleString('en-IN')}</span>
                : <span>₹{originalPrice.toLocaleString('en-IN')}</span>}
            </div>
            {discountPercent > 0 && (
              <div className="bm-price-row">
                <span>Discount ({discountPercent}%)</span>
                <span className="bm-price-saving">−₹{(originalPrice - discountedPrice).toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="bm-price-divider"/>
            <div className="bm-price-row total">
              <span>Total</span>
              <span className="bm-price-final">₹{discountedPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="bm-footer">
          <button className="bm-cancel-btn"  onClick={onClose}>Cancel</button>
          <button className="bm-confirm-btn" onClick={handleConfirm}>✓ Confirm Booking</button>
        </div>
      </div>
    </div>
  );
};

export default UniversalBookingModal;

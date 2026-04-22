import React, { useState } from 'react';
import { Train, Clock, Zap, Coffee } from 'lucide-react';
import UniversalBookingModal from '../components/UniversalBookingModal';

const trains = [
  { id: 1, name: 'Rajdhani Express',     trainNo: '12951', from: 'Mumbai',    to: 'Delhi',     dep: '16:55', arr: '08:15', duration: '15h 20m', price: 1850, class: '3A', available: 42 },
  { id: 2, name: 'Shatabdi Express',     trainNo: '12001', from: 'Delhi',     to: 'Bhopal',    dep: '06:00', arr: '14:00', duration: '8h 00m',  price: 1250, class: 'CC', available: 28 },
  { id: 3, name: 'Vande Bharat Express', trainNo: '22435', from: 'Delhi',     to: 'Varanasi',  dep: '06:00', arr: '14:00', duration: '8h 00m',  price: 1680, class: 'CC', available: 15 },
  { id: 4, name: 'Duronto Express',      trainNo: '12213', from: 'Delhi',     to: 'Mumbai',    dep: '22:30', arr: '17:10', duration: '18h 40m', price: 1990, class: '2A', available: 60 },
  { id: 5, name: 'Garib Rath Express',   trainNo: '12909', from: 'Bengaluru', to: 'Delhi',     dep: '19:00', arr: '22:30', duration: '27h 30m', price: 890,  class: '3A', available: 80 },
  { id: 6, name: 'Tejas Express',        trainNo: '82501', from: 'Mumbai',    to: 'Ahmedabad', dep: '06:40', arr: '13:10', duration: '6h 30m',  price: 1100, class: 'CC', available: 34 },
];

const Trains = () => {
  const [bookTarget, setBookTarget] = useState(null);
  const [toast, setToast]           = useState('');

  const handleConfirm = (b) => {
    setBookTarget(null);
    setToast(`🚆 Train booked! ${b.name} · Seat ${b.seatNumber} · ₹${b.discountedPrice?.toLocaleString('en-IN')}`);
    setTimeout(() => setToast(''), 4500);
  };

  return (
    <div className="page-section">
      <div className="page-hero trains-hero">
        <h1>Book Train Tickets</h1>
        <p>Fast, reliable rail bookings across India</p>
      </div>

      {toast && <div className="booking-success-toast" style={{ margin:'0 0 24px' }}>{toast}</div>}

      <div className="page-content">
        <div className="trains-list">
          {trains.map(t => (
            <div key={t.id} className="train-card">
              <div className="train-left">
                <div className="train-name-row">
                  <Train size={18} color="#008cff" />
                  <span className="train-name">{t.name}</span>
                  <span className="train-number">#{t.trainNo}</span>
                </div>
                <div className="train-route">
                  <div className="train-station">
                    <span className="train-time">{t.dep}</span>
                    <span className="train-city">{t.from}</span>
                  </div>
                  <div className="train-duration-bar">
                    <span className="train-dur-label"><Clock size={11} /> {t.duration}</span>
                    <div className="train-line" />
                  </div>
                  <div className="train-station">
                    <span className="train-time">{t.arr}</span>
                    <span className="train-city">{t.to}</span>
                  </div>
                </div>
                <div className="train-tags">
                  <span className="train-class-tag"><Zap size={11} /> {t.class}</span>
                  {t.class === 'CC' && <span className="train-class-tag catering"><Coffee size={11} /> Catering</span>}
                  <span className="train-seats">{t.available} seats left</span>
                </div>
              </div>
              <div className="train-right">
                <span className="card-price">₹{t.price.toLocaleString()}</span>
                <span className="card-price-sub">/person</span>
                <button className="card-cta train-cta" onClick={() => setBookTarget(t)} id={`book-train-${t.id}`}>
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {bookTarget && (
        <UniversalBookingModal
          item={bookTarget}
          type="train"
          onClose={() => setBookTarget(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
};

export default Trains;

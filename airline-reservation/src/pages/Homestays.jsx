import React, { useState } from 'react';
import { Home, Users, Leaf } from 'lucide-react';
import UniversalBookingModal from '../components/UniversalBookingModal';

const stays = [
  { id: 1, name: 'Heritage Haveli Stay', city: 'Jaipur', host: 'Rajveer Singh', guests: 6, price: 3200, rating: 4.9, tag: 'Superhost', img: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400' },
  { id: 2, name: 'Backwater Houseboat', city: 'Alleppey', host: 'Meena Thomas', guests: 4, price: 5800, rating: 4.8, tag: 'Lakefront', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400' },
  { id: 3, name: 'Misty Mountain Cottage', city: 'Coorg', host: 'Priya Sharma', guests: 5, price: 4100, rating: 4.7, tag: 'Nature', img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
  { id: 4, name: 'Beachside Villa', city: 'Goa', host: 'Carlos Pereira', guests: 8, price: 7500, rating: 4.9, tag: 'Beachfront', img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400' },
  { id: 5, name: 'Desert Camp Luxury', city: 'Jaisalmer', host: 'Anwaar Khan', guests: 3, price: 6200, rating: 4.6, tag: 'Unique', img: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400' },
  { id: 6, name: 'Tea Estate Bungalow', city: 'Munnar', host: 'Saji Varghese', guests: 6, price: 3900, rating: 4.8, tag: 'Scenic', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400' },
];

const Homestays = () => {
  const [bookTarget, setBookTarget] = useState(null);
  const [toast, setToast]           = useState('');

  const handleConfirm = (b) => {
    setBookTarget(null);
    setToast(`🏡 Homestay booked! ${b.name} · ${b.roomType} · ₹${b.discountedPrice?.toLocaleString('en-IN')}`);
    setTimeout(() => setToast(''), 4500);
  };

  return (
    <div className="page-section">
      <div className="page-hero homestays-hero">
        <h1>Unique Places to Stay</h1>
        <p>Live like a local with handcrafted homestay experiences</p>
      </div>

      {toast && <div className="booking-success-toast" style={{ margin:'0 0 24px' }}>{toast}</div>}

      <div className="page-content">
        <div className="cards-grid">
          {stays.map(s => (
            <div key={s.id} className="page-card">
              <div className="card-img-wrapper">
                <img src={s.img} alt={s.name} className="card-img" />
                <div className="card-badge homestay-badge"><Leaf size={12} /> Homestay</div>
                <div className="superhost-tag">{s.tag}</div>
              </div>
              <div className="card-body">
                <div className="card-header-row">
                  <h3 className="card-title">{s.name}</h3>
                  <span className="star-rating">⭐ {s.rating}</span>
                </div>
                <p className="card-sub">📍 {s.city} · <Users size={12} /> Up to {s.guests} guests</p>
                <p className="card-host">Hosted by <strong>{s.host}</strong></p>
                <div className="card-footer">
                  <div>
                    <span className="card-price">₹{s.price.toLocaleString()}</span>
                    <span className="card-price-sub">/night</span>
                  </div>
                  <button className="card-cta homestay-cta" onClick={() => setBookTarget(s)} id={`book-homestay-${s.id}`}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {bookTarget && (
        <UniversalBookingModal
          item={bookTarget}
          type="homestay"
          onClose={() => setBookTarget(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
};

export default Homestays;

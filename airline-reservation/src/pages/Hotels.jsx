import React, { useState } from 'react';
import { Building2, Wifi, Car, Coffee, Shield, Star } from 'lucide-react';
import UniversalBookingModal from '../components/UniversalBookingModal';

const hotels = [
  { id: 1, name: 'The Taj Mahal Palace', city: 'Mumbai', rating: 5, price: 12500, amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'], img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400' },
  { id: 2, name: 'ITC Maurya', city: 'Delhi', rating: 5, price: 9800, amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant'], img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400' },
  { id: 3, name: 'The Leela Palace', city: 'Bengaluru', rating: 5, price: 11200, amenities: ['WiFi', 'Pool', 'Spa', 'Bar'], img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400' },
  { id: 4, name: 'Lemon Tree Premier', city: 'Hyderabad', rating: 4, price: 4500, amenities: ['WiFi', 'Gym', 'Restaurant'], img: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400' },
  { id: 5, name: 'Radisson Blu', city: 'Goa', rating: 4, price: 7200, amenities: ['WiFi', 'Pool', 'Beach Access', 'Bar'], img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400' },
  { id: 6, name: 'Vivanta by Taj', city: 'Jaipur', rating: 4, price: 6900, amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'], img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400' },
];

const amenityIcon = (a) => {
  if (a === 'WiFi') return <Wifi size={12} />;
  if (a === 'Gym')  return <Shield size={12} />;
  if (a === 'Restaurant') return <Coffee size={12} />;
  return <Car size={12} />;
};

const Hotels = () => {
  const [bookTarget, setBookTarget] = useState(null);
  const [toast, setToast]           = useState('');

  const handleConfirm = (b) => {
    setBookTarget(null);
    setToast(`🏨 Hotel booked! ${b.name} · ${b.roomType} · ₹${b.discountedPrice?.toLocaleString('en-IN')}`);
    setTimeout(() => setToast(''), 4500);
  };

  return (
    <div className="page-section">
      <div className="page-hero hotels-hero">
        <h1>Find Your Perfect Stay</h1>
        <p>Explore handpicked hotels across India and beyond</p>
      </div>

      {toast && <div className="booking-success-toast" style={{ margin:'0 0 24px' }}>{toast}</div>}

      <div className="page-content">
        <div className="cards-grid">
          {hotels.map(h => (
            <div key={h.id} className="page-card">
              <div className="card-img-wrapper">
                <img src={h.img} alt={h.name} className="card-img" />
                <div className="card-badge"><Building2 size={12} /> Hotel</div>
              </div>
              <div className="card-body">
                <div className="card-header-row">
                  <h3 className="card-title">{h.name}</h3>
                  <div className="card-rating">
                    {'★'.repeat(h.rating)}<span className="rating-grey">{'★'.repeat(5 - h.rating)}</span>
                  </div>
                </div>
                <p className="card-sub">📍 {h.city}</p>
                <div className="card-amenities">
                  {h.amenities.map(a => (
                    <span key={a} className="amenity-chip">{amenityIcon(a)} {a}</span>
                  ))}
                </div>
                <div className="card-footer">
                  <div>
                    <span className="card-price">₹{h.price.toLocaleString()}</span>
                    <span className="card-price-sub">/night</span>
                  </div>
                  <button className="card-cta" onClick={() => setBookTarget(h)} id={`book-hotel-${h.id}`}>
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
          type="hotel"
          onClose={() => setBookTarget(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
};

export default Hotels;

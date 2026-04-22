import React from 'react';
import { Globe, Camera, Clock, Users } from 'lucide-react';

const packages = [
  { id: 1, name: 'Golden Triangle Tour', destinations: ['Delhi', 'Agra', 'Jaipur'], days: 6, nights: 5, price: 24999, rating: 4.8, type: 'Cultural', img: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=400' },
  { id: 2, name: 'Kerala Backwaters Bliss', destinations: ['Kochi', 'Alleppey', 'Munnar'], days: 7, nights: 6, price: 32000, rating: 4.9, type: 'Nature', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400' },
  { id: 3, name: 'Goa Beaches & Beyond', destinations: ['North Goa', 'South Goa'], days: 4, nights: 3, price: 18500, rating: 4.7, type: 'Beach', img: 'https://images.unsplash.com/photo-1587922546307-776227941871?w=400' },
  { id: 4, name: 'Himalayan Adventure', destinations: ['Manali', 'Rohtang', 'Solang'], days: 8, nights: 7, price: 28000, rating: 4.6, type: 'Adventure', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400' },
  { id: 5, name: 'Rajasthan Royal Safari', destinations: ['Jodhpur', 'Jaisalmer', 'Udaipur'], days: 9, nights: 8, price: 42000, rating: 4.9, type: 'Luxury', img: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400' },
  { id: 6, name: 'Andaman Island Escape', destinations: ['Port Blair', 'Havelock', 'Neil Island'], days: 6, nights: 5, price: 38000, rating: 4.8, type: 'Beach', img: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400' },
];

const typeColors = { Cultural: '#8b5cf6', Nature: '#22c55e', Beach: '#06b6d4', Adventure: '#f59e0b', Luxury: '#f43f5e' };

const HolidayPackages = () => (
  <div className="page-section">
    <div className="page-hero packages-hero">
      <h1>Holiday Packages</h1>
      <p>Curated travel experiences tailored just for you</p>
    </div>
    <div className="page-content">
      <div className="cards-grid">
        {packages.map(p => (
          <div key={p.id} className="page-card">
            <div className="card-img-wrapper">
              <img src={p.img} alt={p.name} className="card-img" />
              <div className="card-badge" style={{ background: typeColors[p.type] || '#008cff' }}>
                <Globe size={12} /> {p.type}
              </div>
            </div>
            <div className="card-body">
              <div className="card-header-row">
                <h3 className="card-title">{p.name}</h3>
                <span className="star-rating">⭐ {p.rating}</span>
              </div>
              <p className="card-sub">
                <Camera size={12} /> {p.destinations.join(' → ')}
              </p>
              <p className="card-sub">
                <Clock size={12} /> {p.days} Days / {p.nights} Nights
              </p>
              <div className="card-footer">
                <div>
                  <span className="pkg-from">Starting from</span>
                  <span className="card-price">₹{p.price.toLocaleString()}</span>
                  <span className="card-price-sub">/person</span>
                </div>
                <button className="card-cta pkg-cta">Explore</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default HolidayPackages;

import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Percent, Gift, TrendingUp, ShieldCheck, User, Users, X } from 'lucide-react';

const offers = [
  { id: 1, title: 'Grab Flat 12% OFF*', desc: 'on Domestic Flights with ICICI Cards', code: 'FLYICICI', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109c05c?w=600', icon: <Percent size={14} />, color: '#008cff' },
  { id: 2, title: 'International Flights Sale', desc: 'Up to ₹5000 OFF on HDFC Credit Cards', code: 'INTLFLY', img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600', icon: <TrendingUp size={14} />, color: '#dc2626' },
  { id: 3, title: 'Luxury Staycation Deals', desc: 'Book Hotels & get free breakfast + dinner', code: 'STAYLUX', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600', icon: <Gift size={14} />, color: '#7c3aed' },
  { id: 4, title: 'Student Special Discount', desc: 'Up to 10% OFF + Extra Baggage Allowance', code: 'STUDENT', img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600', icon: <ShieldCheck size={14} />, color: '#22c55e' },
  { id: 5, title: 'Senior Citizen Fares', desc: 'Special reduced base fares for seniors', code: 'SENIORS', img: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600', icon: <User size={14} />, color: '#f59e0b' },
  { id: 6, title: 'Early Bird Train Offer', desc: '20% OFF on first time bookings', code: 'TRAIN20', img: 'https://images.unsplash.com/photo-1532105956626-9569c03602f6?w=600', icon: <Percent size={14} />, color: '#ef4444' },
  { id: 7, title: 'Weekend Getaway Offer', desc: 'Flat 15% OFF on Saturday & Sunday flights', code: 'WEEKEND', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600', icon: <TrendingUp size={14} />, color: '#0ea5e9' },
  { id: 8, title: 'Group Booking Special', desc: 'Book for 5+ people & get ₹2000 Cashback', code: 'GROUPFL', img: 'https://images.unsplash.com/photo-1539635278303-d4002c07dee3?w=600', icon: <Users size={14} />, color: '#f43f5e' },
  { id: 9, title: 'Thailand Beach Holidays', desc: 'Phuket & Krabi packages starting @ ₹29,990', code: 'BEACHES', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600', icon: <Gift size={14} />, color: '#14b8a6' },
  { id: 10, title: 'Zero Convenience Fees', desc: 'Enjoy Zero Fee on your 1st Domestic Flight', code: 'NOFEES', img: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600', icon: <ShieldCheck size={14} />, color: '#6366f1' },
  { id: 11, title: 'Europe Luxury Tour', desc: 'Up to ₹20,000 OFF on Europe Packages', code: 'EUROPE', img: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=600', icon: <TrendingUp size={14} />, color: '#ec4899' },
  { id: 12, title: 'Maldives Honeymoon', desc: 'Free Water Lounge access + Floating Breakfast', code: 'MALDIVES', img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600', icon: <Gift size={14} />, color: '#06b6d4' },
  { id: 13, title: 'Australian Safari', desc: 'Explore the Outback with 10% Early Bird OFF', code: 'AUSSIE', img: 'https://images.unsplash.com/photo-1707343848552-893e05dba6ac?w=600', icon: <TrendingUp size={14} />, color: '#ea580c' },
  { id: 14, title: 'Swiss Alps Retreat', desc: 'Snow activities + Luxury Chalet Stay inclusive', code: 'SWISS', img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600', icon: <Gift size={14} />, color: '#ef4444' },
  { id: 15, title: 'Turkey Hot Balloons', desc: 'Bucket list Cappadocia flight + Cave Hotel', code: 'BALLOONS', img: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=600', icon: <TrendingUp size={14} />, color: '#f59e0b' },
  { id: 16, title: 'Seychelles Escape', desc: 'Crystal clear water & Private Beach access', code: 'ISLAND', img: 'https://images.unsplash.com/photo-1568849676085-51415703900f?w=600', icon: <Gift size={14} />, color: '#0ea5e9' },
  { id: 17, title: 'Himalayan Trekking', desc: 'Expert guided treks to Base Camp @ 15% OFF', code: 'TREK', img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600', icon: <TrendingUp size={14} />, color: '#10b981' },
  { id: 18, title: 'USA Road Trip Special', desc: 'Car Rental + Stay packages across Route 66', code: 'ROUTE66', img: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600', icon: <TrendingUp size={14} />, color: '#4f46e5' },
];

const ITEMS_PER_PAGE = 6;

const OffersGrid = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOffer, setSelectedOffer] = useState(null);

  const totalPages = Math.ceil(offers.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentOffers = offers.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  const prevPage = () => setCurrentPage((p) => Math.max(1, p - 1));
  const nextPage = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

  return (
    <section className="offers-section">
      <div className="offers-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
        <h2 className="offers-heading" style={{ margin: 0 }}>Offers For You</h2>
        <div className="scroll-controls" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '13px', color: '#888', marginRight: '8px', fontWeight: 600 }}>Page {currentPage} of {totalPages}</span>
          <button className="scroll-btn" onClick={prevPage} disabled={currentPage === 1} style={{ background: currentPage === 1 ? '#f5f5f5' : 'white', border: '1px solid #ddd', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}>
            <ChevronLeft size={20} color={currentPage === 1 ? '#ccc' : '#333'} />
          </button>
          <button className="scroll-btn" onClick={nextPage} disabled={currentPage === totalPages} style={{ background: currentPage === totalPages ? '#f5f5f5' : 'white', border: '1px solid #ddd', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}>
            <ChevronRight size={20} color={currentPage === totalPages ? '#ccc' : '#333'} />
          </button>
        </div>
      </div>

      <div className="offers-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
        {currentOffers.map((o) => (
          <div key={o.id} className="offer-card" onClick={() => setSelectedOffer(o)}>
            <div className="offer-img-box" style={{ position: 'relative', height: '180px', borderRadius: '16px', overflow: 'hidden' }}>
              <img src={o.img} alt={o.title} className="offer-img" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="offer-tag" style={{ position: 'absolute', bottom: '15px', left: '15px', background: 'white', padding: '5px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 800, color: o.color, display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                {o.icon} <span>{o.code}</span>
              </div>
            </div>
            <div className="offer-info" style={{ padding: '15px 5px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 5px 0', color: '#222' }}>{o.title}</h3>
              <p style={{ fontSize: '13px', color: '#666', margin: 0, lineHeight: 1.4 }}>{o.desc}</p>
              <button className="book-now-btn" style={{ padding: 0, marginTop: '12px', fontSize: '14px', border: 'none', background: 'none', color: '#008cff', fontWeight: 700, cursor: 'pointer' }}>
                VIEW DETAILS →
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedOffer && (
        <div className="modal-overlay bm-overlay" onClick={(e) => e.target === e.currentTarget && setSelectedOffer(null)}>
          <div className="bm-modal" style={{ maxWidth: '460px' }}>
            <div className="bm-header">
              <div className="bm-header-title">Offer Details</div>
              <button className="bm-close-btn" onClick={() => setSelectedOffer(null)}><X size={18} /></button>
            </div>
            <img src={selectedOffer.img} alt={selectedOffer.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: selectedOffer.color, fontWeight: 700, fontSize: '14px' }}>
                {selectedOffer.icon} <span style={{ background: '#f5f5f5', padding: '6px 10px', borderRadius: '6px' }}>Promo Code: {selectedOffer.code}</span>
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '10px', color: '#111' }}>{selectedOffer.title}</h2>
              <p style={{ color: '#555', fontSize: '15px', lineHeight: 1.6, marginBottom: '30px' }}>
                {selectedOffer.desc}. Use this promo code during checkout to avail exclusive benefits. Valid for a limited time only. Make sure to check the terms and conditions before proceeding.
              </p>
              <button className="bm-confirm-btn" style={{ width: '100%', padding: '15px', fontSize: '16px' }} onClick={() => {
                alert(`Offer ${selectedOffer.code} applied! Proceeding to book.`);
                setSelectedOffer(null);
              }}>
                Redeem & Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OffersGrid;

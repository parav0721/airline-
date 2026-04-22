import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Plane, ArrowLeft, Loader, Calendar, Users,
  AlertCircle, CheckCircle, XCircle, Tag, Clock,
  Filter, ChevronDown, ShieldCheck, MapPin
} from 'lucide-react';
import { format } from 'date-fns';

const API = 'http://localhost:5000/api';

/* ── Fare Discounts ── */
const FARE_DISCOUNTS = {
  regular: 0,
  student: 0.10,
  'senior citizen': 0.15,
  'armed forces': 0.20
};

/* ── Airline branding ── */
const AIRLINE_INFO = {
  IndiGo:              { color: '#0067ff', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/IndiGo_Airlines_logo.svg/2560px-IndiGo_Airlines_logo.svg.png' },
  'Air India':         { color: '#c8102e', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Air_India_Logo.svg/1024px-Air_India_Logo.svg.png' },
  Vistara:             { color: '#4b0082', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Vistara_logo.svg/1200px-Vistara_logo.svg.png' },
  SpiceJet:            { color: '#ff4500', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/SpiceJet_logo.svg/2560px-SpiceJet_logo.svg.png' },
  'AirAsia India':     { color: '#ee2737', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/AirAsia_Logo.svg/1200px-AirAsia_Logo.svg.png' },
  Emirates:            { color: '#d4af37', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Emirates_logo.svg/1200px-Emirates_logo.svg.png' },
  'Qatar Airways':     { color: '#8e1234', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/9b/Qatar_Airways_Logo.svg/1200px-Qatar_Airways_Logo.svg.png' },
  'Singapore Airlines': { color: '#1a5276', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6b/Singapore_Airlines_Logo_2.svg/1200px-Singapore_Airlines_Logo_2.svg.png' },
  'British Airways':   { color: '#002366', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/3/30/British_Airways_Logo.svg/1200px-British_Airways_Logo.svg.png' },
  'Lufthansa':           { color: '#001f3f', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Lufthansa_Logo_2018.svg/1200px-Lufthansa_Logo_2018.svg.png' }
};

const AvailableFlights = () => {
  const location = useLocation();
  const navigate  = useNavigate();
  const searchParams    = location.state || {};

  const [loading,  setLoading]  = useState(true);
  const [rawFlights, setRawFlights] = useState([]);
  const [toast,    setToast]    = useState({ msg: '', type: '' });
  const [booking,  setBooking]  = useState(null);

  // Filters State
  const [filters, setFilters] = useState({
    priceRange: 150000,
    stops: 'all', 
    airlines: [],
  });

  // Sorting State
  const [sortBy, setSortBy] = useState('price'); // 'price', 'duration', 'departureTime'

  const { from, to, departureDate, travellers, fareType } = searchParams;
  const numTravellers = travellers ? (travellers.adults + travellers.children + travellers.infants) : 1;

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: '' }), 4000);
  };

  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      try {
        // Use the preferred GET /api/flights?from=...&to=... API
        const query = new URLSearchParams({
          from: from || '',
          to: to || '',
          limit: 'all',
          date: departureDate ? format(new Date(departureDate), 'yyyy-MM-dd') : ''
        });

        const res = await fetch(`${API}/flights?${query.toString()}`);
        const result = await res.json();

        if (result.success) {
          const fetchedData = result.data?.data || result.data || [];
          setRawFlights(fetchedData);
          if (fetchedData.length > 0) {
            const max = Math.max(...fetchedData.map(f => f.price));
            setFilters(prev => ({ ...prev, priceRange: Math.max(max, prev.priceRange) }));
          }
        } else {
          showToast(`❌ ${result.message || 'Failed to fetch flights.'}`, 'error');
        }
      } catch (err) {
        showToast('❌ Connection error. Is the server running?', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, [from, to, departureDate]);

  const filteredAndSortedFlights = useMemo(() => {
    let result = [...rawFlights];

    // Basic Search Filter (redundant if API is exact, but safe)
    if (from) result = result.filter(f => f.from.toLowerCase().includes(from.toLowerCase()) || f.fromCode === from.toUpperCase());
    if (to) result = result.filter(f => f.to.toLowerCase().includes(to.toLowerCase()) || f.toCode === to.toUpperCase());

    // UI Filters
    result = result.filter(f => f.price <= filters.priceRange);
    if (filters.stops !== 'all') {
      if (filters.stops === '0') result = result.filter(f => f.stops === 0);
      else result = result.filter(f => f.stops >= 1);
    }
    if (filters.airlines.length > 0) {
      result = result.filter(f => filters.airlines.includes(f.airline));
    }

    const discount = FARE_DISCOUNTS[(fareType || 'regular').toLowerCase()] || 0;

    // Sorting
    result.sort((a, b) => {
      // Use original price for search sorting consistency
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'departureTime') return a.departureTime.localeCompare(b.departureTime);
      if (sortBy === 'duration') {
        const getMins = s => {
          const m = s.match(/(\d+)h\s+(\d+)m/);
          return m ? parseInt(m[1])*60 + parseInt(m[2]) : 0;
        };
        return getMins(a.duration) - getMins(b.duration);
      }
      return 0;
    });

    return result.map(f => ({
      ...f,
      originalPrice: f.price,
      discountedPrice: Math.floor(f.price * (1 - discount))
    }));
  }, [rawFlights, filters, sortBy, from, to, fareType]);

  const handleBookNow = async (flight) => {
    const token = localStorage.getItem('token');
    if (!token) { showToast('⚠️ Please log in to book flights.', 'warn'); return; }
    setBooking(flight.id);
    try {
      const res = await fetch(`${API}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ flightId: flight.id, passengers: numTravellers }),
      });
      const data = await res.json();
      if (data.success) {
        showToast(`✅ Successfully booked ${flight.airline} ${flight.flightNumber}!`);
        setRawFlights(prev => prev.map(f => f.id === flight.id ? { ...f, seatsAvailable: Math.max(0, f.seatsAvailable - numTravellers) } : f));
      } else {
        showToast(`❌ ${data.message || 'Booking failed.'}`, 'error');
      }
    } catch { showToast('❌ Network error.', 'error'); } finally { setBooking(null); }
  };

  const uniqueAirlines = [...new Set(rawFlights.map(f => f.airline))].sort();

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', color: '#1e293b', paddingBottom: 60 }}>
      
      {/* Toast Notification */}
      {toast.msg && (
        <div style={{
          position: 'fixed', top: 30, left: '50%', transform: 'translateX(-50%)',
          zIndex: 9999, padding: '12px 24px', background: toast.type==='success'?'#16a34a':toast.type==='error'?'#dc2626':'#d97706',
          color: 'white', borderRadius: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
        }}>
          {toast.type==='success'?<CheckCircle size={18}/>:<AlertCircle size={18}/>} {toast.msg}
        </div>
      )}

      {/* Hero / Header */}
      <div style={{ background: 'linear-gradient(135deg, #0066ff, #004cc4)', color: 'white', padding: '30px 0 60px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <button onClick={() => navigate('/')} style={{ background: 'white', color: '#0066ff', border: 'none', width: 40, height: 40, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>
                {from || 'All'} → {to || 'All Destinations'}
              </h1>
              <p style={{ opacity: 0.8, fontSize: 13, fontWeight: 600 }}>
                {departureDate ? format(new Date(departureDate), 'EEE, dd MMM yyyy') : 'All Dates'} • {numTravellers} Traveller{numTravellers>1?'s':''}
              </p>
            </div>
          </div>
          <button onClick={() => navigate('/')} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: 'none', padding: '10px 24px', borderRadius: 10, fontWeight: 700, cursor: 'pointer', backdropFilter: 'blur(10px)' }}>MODIFY SEARCH</button>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '-30px auto 0', padding: '0 24px', display: 'grid', gridTemplateColumns: '280px 1fr', gap: 24 }}>
        
        {/* Filters Sidebar */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ background: 'white', borderRadius: 16, padding: '24px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 900, fontSize: 16, marginBottom: 20 }}>
              <Filter size={18} color="#0066ff" /> QUICK FILTERS
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 12, fontWeight: 800, color: '#94a3b8', display: 'block', marginBottom: 12, letterSpacing: '0.05em' }}>STOPS</label>
              <div style={{ display: 'flex', gap: 6 }}>
                {['all', '0', '1+'].map(s => (
                  <button key={s} onClick={() => setFilters(prev => ({...prev, stops: s}))} style={{ flex: 1, padding: '8px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12, fontWeight: 700, background: filters.stops===s?'#0066ff':'white', color: filters.stops===s?'white':'#1e293b', cursor: 'pointer' }}>
                    {s==='all'?'All':s==='0'?'Non-stop':'1+ Stop'}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 800, color: '#94a3b8' }}>ONE-WAY PRICE</label>
                <span style={{ fontWeight: 800, color: '#0066ff' }}>₹{filters.priceRange.toLocaleString()}</span>
              </div>
              <input type="range" min="0" max="150000" step="1000" value={filters.priceRange} onChange={(e) => setFilters(prev => ({...prev, priceRange: parseInt(e.target.value)}))} style={{ width: '100%', accentColor: '#0066ff' }} />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 800, color: '#94a3b8', display: 'block', marginBottom: 12 }}>AIRLINES</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {uniqueAirlines.map(name => (
                  <label key={name} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                    <input type="checkbox" checked={filters.airlines.includes(name)} onChange={() => setFilters(prev => ({ ...prev, airlines: prev.airlines.includes(name) ? prev.airlines.filter(a => a!==name) : [...prev.airlines, name] }))} style={{ width: 18, height: 18 }} />
                    {name}
                  </label>
                ))}
              </div>
            </div>
          </div>
          
          <div style={{ background: '#ffffff', borderRadius: 16, padding: '20px', border: '1px solid #0066ff20' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#16a34a', fontWeight: 800, fontSize: 14 }}>
              <ShieldCheck size={20} /> SafeTravel Assured
            </div>
            <p style={{ fontSize: 11, color: '#64748b', marginTop: 8, lineHeight: 1.5 }}>Our partners ensure strictly sanitized flights and complete medical assistance on board.</p>
          </div>
        </aside>

        {/* Main Section */}
        <section>
          {/* Sorting Bar */}
          <div style={{ background: 'white', borderRadius: 16, padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <span style={{ fontWeight: 800, fontSize: 14 }}>{filteredAndSortedFlights.length} Flights Available</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 12, fontWeight: 800, color: '#94a3b8' }}>SORT BY:</span>
              <div style={{ display: 'flex', gap: 4, background: '#f1f5f9', padding: 4, borderRadius: 10 }}>
                {[
                  { id: 'price', label: 'Cheapest' },
                  { id: 'duration', label: 'Fastest' },
                  { id: 'departureTime', label: 'Earliest' }
                ].map(opt => (
                  <button key={opt.id} onClick={() => setSortBy(opt.id)} style={{ padding: '6px 16px', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', background: sortBy===opt.id?'white':'transparent', color: sortBy===opt.id?'#0066ff':'#64748b', boxShadow: sortBy===opt.id?'0 2px 5px rgba(0,0,0,0.05)':'none' }}>{opt.label}</button>
                ))}
              </div>
            </div>
          </div>

          {/* Flight Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '80px 0' }}>
                <Loader size={48} color="#0066ff" style={{ animation: 'spin 1s linear infinite' }} />
                <p style={{ marginTop: 16, fontWeight: 700, color: '#64748b' }}>Fetching best fares for you...</p>
              </div>
            ) : filteredAndSortedFlights.length === 0 ? (
              <div style={{ background: 'white', borderRadius: 20, padding: '80px 24px', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                <div style={{ background: '#f1f5f9', width: 80, height: 80, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <Plane size={40} color="#cbd5e1" />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 900 }}>No Flights Found</h3>
                <p style={{ color: '#64748b', marginTop: 8 }}>Try widening your price range or filter by different airlines.</p>
                <button onClick={() => setFilters({ priceRange: 150000, stops: 'all', airlines: [] })} style={{ marginTop: 24, padding: '12px 30px', background: '#0066ff', color: 'white', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>Reset All Filters</button>
              </div>
            ) : (
              filteredAndSortedFlights.map(f => {
                const brand = AIRLINE_INFO[f.airline] || { color: '#0066ff', logo: null };
                const isBooking = booking === f.id;
                
                return (
                  <div key={f.id} style={{ 
                    background: 'white', borderRadius: 16, overflow: 'hidden', display: 'flex', 
                    boxShadow: '0 4px 15px rgba(0,0,0,0.05)', transition: 'transform 0.2s', border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ width: 6, background: brand.color }} />
                    <div style={{ flex: 1, padding: '24px', display: 'grid', gridTemplateColumns: '200px 1fr 180px', alignItems: 'center', gap: 20 }}>
                      
                      {/* Airline Info (Text-Only) */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <div style={{ fontWeight: 900, fontSize: 18, color: '#1e293b', letterSpacing: '-0.02em' }}>{f.airline}</div>
                        <div style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'monospace', fontWeight: 600 }}>{f.flightNumber}</div>
                        {fareType && fareType !== 'regular' && (
                          <div style={{ fontSize: 10, color: '#0066ff', fontWeight: 800, background: '#0066ff10', padding: '2px 6px', borderRadius: 4, display: 'inline-block', marginTop: 4, border: '1px solid #0066ff30' }}>
                            {fareType.toUpperCase()} FARE applied
                          </div>
                        )}
                      </div>

                      {/* Journey Details */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: 24, justifyContent: 'center' }}>
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 2 }}>{f.departureTime}</div>
                          <div style={{ fontSize: 13, fontWeight: 800 }}>{f.fromCode}</div>
                          <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>{f.from}</div>
                        </div>

                        <div style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
                          <span style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{f.duration}</span>
                          <div style={{ width: '100%', height: 2, background: '#e2e8f0', margin: '8px 0', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: -5, left: '50%', transform: 'translateX(-50%)', background: 'white', padding: '0 4px' }}>
                              <Plane size={12} color="#0066ff" style={{ transform: 'rotate(90deg)' }} />
                            </div>
                          </div>
                          <span style={{ fontSize: 10, color: f.stops===0?'#16a34a':'#f59e0b', fontWeight: 800, letterSpacing: '0.05em' }}>{f.stops===0?'NON-STOP':`${f.stops} STOP`}</span>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 24, fontWeight: 900, marginBottom: 2 }}>{f.arrivalTime}</div>
                          <div style={{ fontSize: 13, fontWeight: 800 }}>{f.toCode}</div>
                          <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>{f.to}</div>
                        </div>
                      </div>

                      {/* Pricing & Booking */}
                      <div style={{ borderLeft: '1px solid #f1f5f9', paddingLeft: 20, textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        {f.originalPrice !== f.discountedPrice ? (
                          <div style={{ marginBottom: 4 }}>
                            <div style={{ fontSize: 14, color: '#94a3b8', textDecoration: 'line-through', fontWeight: 700 }}>₹{f.originalPrice.toLocaleString()}</div>
                            <div style={{ fontSize: 32, fontWeight: 900, color: '#1e293b', lineHeight: 1 }}>₹{f.discountedPrice.toLocaleString()}</div>
                          </div>
                        ) : (
                          <div style={{ fontSize: 32, fontWeight: 900, color: '#1e293b', marginBottom: 4 }}>₹{f.price.toLocaleString()}</div>
                        )}
                        <button 
                          disabled={isBooking || f.seatsAvailable === 0}
                          onClick={() => handleBookNow(f)}
                          style={{ 
                            width: '100%', padding: '12px', background: f.seatsAvailable===0?'#cbd5e1':'linear-gradient(135deg, #0066ff, #004cc4)', 
                            color: 'white', border: 'none', borderRadius: 10, fontWeight: 800, marginTop: 4, cursor: f.seatsAvailable===0?'not-allowed':'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,102,255,0.2)'
                          }}
                        >
                          {isBooking ? <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} /> : f.seatsAvailable===0?'SOLD OUT':'BOOK'}
                        </button>
                        <div style={{ fontSize: 11, color: f.seatsAvailable <= 10 ? '#ef4444' : '#64748b', marginTop: 10, fontWeight: 700 }}>
                          {f.seatsAvailable <= 10 ? `⚠️ Only ${f.seatsAvailable} left!` : `${f.seatsAvailable} seats left`}
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default AvailableFlights;

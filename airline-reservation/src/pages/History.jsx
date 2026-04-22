import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plane, Calendar, Tag, ArrowLeft,
  Trash2, Inbox, Building2, Train, Home as HomeIcon,
  RefreshCw, CheckCircle, XCircle, Users,
} from 'lucide-react';

const API = 'http://localhost:5000/api';

const STATUS_STYLES = {
  CONFIRMED: { bg: '#dcfce7', color: '#16a34a', label: 'Confirmed' },
  CANCELLED: { bg: '#fee2e2', color: '#dc2626', label: 'Cancelled' },
};

const History = () => {
  const [bookings,  setBookings]  = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState('');
  const [cancelling, setCancelling] = useState(null);
  const navigate = useNavigate();

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('not_logged_in');
        setLoading(false);
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };

      // Fetch both flight and general bookings (hotels/trains) in parallel
      const [flightRes, generalRes] = await Promise.all([
        fetch(`${API}/bookings/my`, { headers }),
        fetch(`${API}/general-bookings/my`, { headers })
      ]);

      const flights = await flightRes.json();
      const generals = await generalRes.json();

      if (!flights.success || !generals.success) {
        setError('Failed to load some bookings.');
        return;
      }

      // Process Flight Bookings
      const adaptedFlights = (flights.data?.data ?? []).map(b => ({
        id:            b._id,
        type:          'flight',
        status:        b.status || 'CONFIRMED',
        name:          b.flightId?.airline || b.flightId?.flightName || 'Unknown Airline',
        code:          b.flightId?.flightNumber || b.flightId?.flightCode || 'N/A',
        from:          b.flightId?.from || '-',
        to:            b.flightId?.to || '-',
        depTime:       b.flightId?.departureTime || '-',
        arrTime:       b.flightId?.arrivalTime || '-',
        duration:      b.flightId?.duration || '-',
        date:          b.flightId?.date || b.createdAt?.split('T')[0] || 'N/A',
        fareType:      b.fareType || 'Regular',
        price:         b.flightId?.price || 0,
        passengers:    b.passengers || 1,
        createdAt:     b.createdAt
      }));

      // Process General Bookings
      const adaptedGenerals = (generals.data?.data ?? []).map(b => ({
        id:            b._id,
        type:          b.type, // hotel, train, homestay
        status:        b.status || 'CONFIRMED',
        name:          b.name,
        date:          b.date,
        fareType:      b.fareType || 'Regular',
        price:         b.price || 0,
        passengers:    1, // General bookings are usually single-entity entries here
        city:          b.city,
        from:          b.from,
        to:            b.to,
        roomType:      b.roomType,
        nights:        b.nights,
        seatNumber:    b.seatNumber,
        createdAt:     b.createdAt
      }));

      // Combine and sort by date created (newest first)
      const all = [...adaptedFlights, ...adaptedGenerals].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );

      setBookings(all);
    } catch (err) {
      console.error('History fetch error:', err);
      setError('Connection error. Is the server running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchHistory(); }, [fetchHistory]);

  const handleCancel = async (bookingId, type) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    setCancelling(bookingId);
    try {
      const token = localStorage.getItem('token');
      const endpoint = type === 'flight' 
        ? `${API}/bookings/${bookingId}` 
        : `${API}/general-bookings/${bookingId}`;

      const res = await fetch(endpoint, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (data.success) {
        setBookings(prev =>
          prev.map(b => b.id === bookingId ? { ...b, status: 'CANCELLED' } : b)
        );
      } else {
        alert(data.message || 'Cancellation failed.');
      }
    } catch (err) {
      alert('Connection error. Please try again.');
    } finally {
      setCancelling(null);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'hotel':    return <Building2 size={16} />;
      case 'homestay': return <HomeIcon size={16} />;
      case 'train':    return <Train size={16} />;
      default:         return <Plane size={16} />;
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 20px' }}>
        <RefreshCw size={48} color="#0066ff" style={{ animation: 'spin 1s linear infinite', marginBottom: 20 }} />
        <p style={{ color: '#64748b', fontSize: 16 }}>Loading your travel history…</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error === 'not_logged_in') {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px' }}>
        <Inbox size={64} color="#94a3b8" style={{ marginBottom: 20 }} />
        <h2 style={{ color: '#1e293b', marginBottom: 8 }}>Login Required</h2>
        <p style={{ color: '#64748b', maxWidth: 360, margin: '0 auto 24px' }}>Please log in to view your bookings.</p>
        <button onClick={() => navigate('/')} style={{ padding: '12px 28px', background: '#0066ff', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
          Back to Home
        </button>
      </div>
    );
  }

  const confirmed = bookings.filter(b => b.status === 'CONFIRMED').length;
  const cancelled = bookings.filter(b => b.status === 'CANCELLED').length;

  return (
    <div className="history-page" style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)', padding: '24px', color: 'white' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20 }}>
            <ArrowLeft size={16} /> Back
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>My Bookings</h1>
              <p style={{ margin: '6px 0 0', opacity: 0.7 }}>{bookings.length} total entries</p>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ background: 'rgba(22,163,74,0.2)', borderRadius: 8, padding: '8px 14px', textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{confirmed}</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>Confirmed</div>
              </div>
              <div style={{ background: 'rgba(220,38,38,0.2)', borderRadius: 8, padding: '8px 14px', textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{cancelled}</div>
                <div style={{ fontSize: 11, opacity: 0.8 }}>Cancelled</div>
              </div>
              <button onClick={fetchHistory} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', borderRadius: 8, padding: '8px 12px', cursor: 'pointer' }}>
                <RefreshCw size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '28px 16px' }}>
        {bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px' }}>
            <Inbox size={72} color="#cbd5e1" style={{ marginBottom: 20 }} />
            <h3 style={{ color: '#1e293b' }}>No Bookings Yet</h3>
            <button onClick={() => navigate('/')} style={{ marginTop: 24, padding: '12px 28px', background: '#0066ff', color: 'white', border: 'none', borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>
              Book Now
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))', gap: 20 }}>
            {bookings.map((b) => {
              const st = STATUS_STYLES[b.status] || STATUS_STYLES.CONFIRMED;
              const isCancelling = cancelling === b.id;

              return (
                <div key={b.id} style={{ background: 'white', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', border: b.status === 'CANCELLED' ? '1px solid #fecaca' : '1px solid #e2e8f0', opacity: b.status === 'CANCELLED' ? 0.75 : 1 }}>
                  <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e3a5f)', padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'white' }}>
                      {getIcon(b.type)}
                      <div>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>{b.name}</span>
                        {b.code && <span style={{ fontSize: 11, opacity: 0.7, marginLeft: 8 }}>{b.code}</span>}
                      </div>
                    </div>
                    <div style={{ background: st.bg, color: st.color, borderRadius: 20, padding: '4px 10px', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                      {b.status === 'CONFIRMED' ? <CheckCircle size={10} /> : <XCircle size={10} />}
                      {st.label}
                    </div>
                  </div>

                  <div style={{ padding: '18px' }}>
                    {b.type === 'flight' || b.type === 'train' ? (
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                        <div>
                          <div style={{ fontSize: 11, color: '#94a3b8' }}>From</div>
                          <div style={{ fontWeight: 700 }}>{b.from}</div>
                          {b.depTime && <div style={{ fontSize: 13, color: '#64748b' }}>{b.depTime}</div>}
                        </div>
                        <div style={{ textAlign: 'center', opacity: 0.5 }}>
                          <div style={{ fontSize: 10 }}>{b.duration || 'Direct'}</div>
                          <div style={{ width: 40, height: 1, background: '#cbd5e1', margin: '4px auto' }} />
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 11, color: '#94a3b8' }}>To</div>
                          <div style={{ fontWeight: 700 }}>{b.to}</div>
                          {b.arrTime && <div style={{ fontSize: 13, color: '#64748b' }}>{b.arrTime}</div>}
                        </div>
                      </div>
                    ) : (
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ fontSize: 11, color: '#94a3b8' }}>Location</div>
                        <div style={{ fontWeight: 700 }}>📍 {b.city}</div>
                      </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, background: '#f8fafc', padding: '10px', borderRadius: 8 }}>
                      <div>
                        <div style={{ fontSize: 10, color: '#94a3b8' }}>Date</div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{b.date}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 10, color: '#94a3b8' }}>{b.type === 'train' ? 'Seat' : b.type === 'hotel' ? 'Room' : 'Class'}</div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{b.seatNumber || b.roomType || b.fareType}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 10, color: '#94a3b8' }}>{b.nights ? 'Length' : 'Fares'}</div>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{b.nights ? `${b.nights} Nights` : b.fareType}</div>
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '14px 18px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: 10, color: '#94a3b8' }}>Total Price</div>
                      <div style={{ fontSize: 18, fontWeight: 800 }}>₹{(b.price * b.passengers).toLocaleString('en-IN')}</div>
                    </div>
                    {b.status === 'CONFIRMED' && (
                      <button onClick={() => handleCancel(b.id, b.type)} disabled={isCancelling} style={{ padding: '8px 14px', background: 'white', color: '#dc2626', border: '1px solid #fecaca', borderRadius: 8, fontWeight: 600, fontSize: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                        {isCancelling ? <RefreshCw size={12} className="animate-spin" /> : <Trash2 size={12} />}
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { User, Menu, Plane, LogOut, X, Ticket, History } from 'lucide-react';
import AuthModal from './AuthModal';
import { useAuth } from '../App';

const navItems = [
  { id: '',          label: 'Flights'          },
  { id: 'hotels',    label: 'Hotels'           },
  { id: 'homestays', label: 'Homestays'        },
  { id: 'packages',  label: 'Holiday Packages' },
  { id: 'trains',    label: 'Trains'           },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const [showAuth,    setShowAuth]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const location = useLocation();
  const navigate  = useNavigate();

  const activePath = location.pathname === '/' ? '' : location.pathname.substring(1);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* LOGO */}
          <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
            <div className="logo-icon-wrapper">
              <Plane className="logo-icon" size={24} />
            </div>
            <span className="logo-text">AeroBooking</span>
          </Link>

          {/* NAV LINKS (desktop) */}
          <div className="navbar-menu">
            {navItems.map(item => (
              <Link
                key={item.id}
                to={`/${item.id}`}
                className={`nav-link ${activePath === item.id ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* ACTIONS */}
          <div className="navbar-actions">

            {/* History shortcut */}
            <button
              onClick={() => navigate('/history')}
              title="Booking History"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white', borderRadius: 8,
                padding: '8px 12px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 13,
              }}
            >
              <Ticket size={15} /> History
            </button>

            {user ? (
              <div className="user-chip">
                <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                <span className="user-name">Hi, {user.name.split(' ')[0]}</span>
                <button
                  className="logout-btn"
                  title="Logout"
                  onClick={logout}
                  style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', display: 'flex' }}
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button className="login-btn" onClick={() => setShowAuth(true)} id="login-btn">
                <div className="login-icon-wrapper"><User size={16} /></div>
                <span>Login / Register</span>
              </button>
            )}

            {/* Mobile hamburger */}
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(o => !o)} id="mobile-menu-btn">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="mobile-nav-drawer">
            {navItems.map(item => (
              <Link
                key={item.id}
                to={`/${item.id}`}
                className={`mobile-nav-link ${activePath === item.id ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/history"
              className={`mobile-nav-link ${activePath === 'history' ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Booking History
            </Link>
          </div>
        )}
      </nav>

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
        />
      )}
    </>
  );
};

export default Navbar;

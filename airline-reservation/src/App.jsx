import React, { createContext, useContext, useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Hotels from './pages/Hotels';
import Homestays from './pages/Homestays';
import HolidayPackages from './pages/HolidayPackages';
import Trains from './pages/Trains';
import AvailableFlights from './pages/AvailableFlights';
import History from './pages/History';
import './styles.css';

/* ─── Global Auth Context ─────────────────────────────── */
export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });

  const login = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData.user));
    localStorage.setItem('token', userData.token);
    setUser(userData.user);
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

/* ─── App ──────────────────────────────────────────────── */
function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/"          element={<Home />}            />
          <Route path="/hotels"    element={<Hotels />}          />
          <Route path="/homestays" element={<Homestays />}       />
          <Route path="/packages"  element={<HolidayPackages />} />
          <Route path="/trains"    element={<Trains />}          />
          <Route path="/booking"   element={<AvailableFlights />}/>
          <Route path="/history"   element={<History />}         />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;

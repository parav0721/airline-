import React, { useState, forwardRef, useEffect, useRef } from "react";
import { ArrowRightLeft, ChevronDown, MapPin, Search, Users, X } from "lucide-react";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import { useNavigate } from 'react-router-dom';
import SpecialFares from "./SpecialFares";
import "react-datepicker/dist/react-datepicker.css";

/* ---------------- DATA ---------------- */

const domesticCities = [
  { city: "Delhi",       code: "DEL", airport: "Indira Gandhi Intl Airport" },
  { city: "Mumbai",      code: "BOM", airport: "Chhatrapati Shivaji Maharaj Intl" },
  { city: "Bengaluru",   code: "BLR", airport: "Kempegowda International Airport" },
  { city: "Hyderabad",   code: "HYD", airport: "Rajiv Gandhi International Airport" },
  { city: "Chennai",     code: "MAA", airport: "Chennai International Airport" },
  { city: "Kolkata",     code: "CCU", airport: "Netaji Subhas Chandra Bose Intl" },
  { city: "Pune",        code: "PNQ", airport: "Pune Airport" },
  { city: "Ahmedabad",   code: "AMD", airport: "Sardar Vallabhbhai Patel Intl" },
  { city: "Jaipur",      code: "JAI", airport: "Jaipur International Airport" },
  { city: "Goa",         code: "GOI", airport: "Dabolim Airport" },
];

const asiaPacific = [
  { city: "Singapore",    code: "SIN", airport: "Changi Airport" },
  { city: "Tokyo",        code: "HND", airport: "Haneda Airport" },
  { city: "Hong Kong",    code: "HKG", airport: "Hong Kong Intl Airport" },
  { city: "Bangkok",      code: "BKK", airport: "Suvarnabhumi Airport" },
  { city: "Sydney",       code: "SYD", airport: "Sydney Kingsford Smith Airport" },
  { city: "Melbourne",    code: "MEL", airport: "Melbourne Airport" },
  { city: "Dubai",        code: "DXB", airport: "Dubai International Airport" },
  { city: "Doha",         code: "DOH", airport: "Hamad International Airport" },
  { city: "Istanbul",     code: "IST", airport: "Istanbul Airport" },
];

const westernHubs = [
  { city: "London",       code: "LHR", airport: "Heathrow Airport" },
  { city: "Paris",        code: "CDG", airport: "Charles de Gaulle Airport" },
  { city: "Frankfurt",    code: "FRA", airport: "Frankfurt Airport" },
  { city: "New York",     code: "JFK", airport: "John F. Kennedy Intl Airport" },
  { city: "San Francisco",code: "SFO", airport: "San Francisco Intl Airport" },
  { city: "Los Angeles",  code: "LAX", airport: "Los Angeles Intl Airport" },
  { city: "Toronto",      code: "YYZ", airport: "Toronto Pearson Intl Airport" },
  { city: "Vancouver",    code: "YVR", airport: "Vancouver International Airport" },
  { city: "Cape Town",    code: "CPT", airport: "Cape Town International Airport" },
  { city: "Rio de Janeiro",code: "GIG", airport: "Galeão International Airport" },
];

const allCities = [...domesticCities, ...asiaPacific, ...westernHubs];
const cabinClasses = ["Economy", "Premium Economy", "Business", "First Class"];

/* ---------------- CITY POPUP ---------------- */

const CityPopup = ({ title, onSelect, onClose, excludeCity }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const filtered = (list) =>
    list.filter(
      (d) =>
        d.city.toLowerCase().includes(query.toLowerCase()) ||
        d.code.toLowerCase().includes(query.toLowerCase()) ||
        d.airport.toLowerCase().includes(query.toLowerCase())
    ).filter((d) => d.city !== excludeCity);

  const renderCityChip = (d) => (
    <div key={d.code} className="city-chip" onClick={() => onSelect(d)}>
      <span className="chip-code">{d.code}</span>
      <span className="chip-name">{d.city}</span>
    </div>
  );

  const renderCityRow = (d) => (
    <div key={d.code} className="city-row" onClick={() => onSelect(d)}>
      <div className="city-row-icon"><MapPin size={14} color="#008cff" /></div>
      <div className="city-row-info">
        <span className="city-row-name">{d.city} <span className="city-row-code">({d.code})</span></span>
        <span className="city-row-airport">{d.airport}</span>
      </div>
    </div>
  );

  const showSections = query.trim() === "";

  return (
    <div className="city-popup">
      <div className="city-popup-header">
        <span className="city-popup-title">{title}</span>
        <button className="city-popup-close" onClick={(e) => { e.stopPropagation(); onClose(); }}><X size={16} /></button>
      </div>
      <div className="city-search-box">
        <Search size={15} color="#9b9b9b" />
        <input ref={inputRef} type="text" placeholder="History or Search City..." value={query} onChange={(e) => setQuery(e.target.value)} onClick={(e) => e.stopPropagation()} />
      </div>
      <div className="city-popup-body">
        {showSections ? (
          <>
            <p className="city-section-label">🏠 Domestic (India)</p>
            <div className="city-chips">{filtered(domesticCities).map(renderCityChip)}</div>
            <p className="city-section-label">🌏 Asia-Pacific & Middle East</p>
            <div className="city-chips">{filtered(asiaPacific).map(renderCityChip)}</div>
            <p className="city-section-label">🌍 Western Hubs & More</p>
            <div className="city-chips">{filtered(westernHubs).map(renderCityChip)}</div>
          </>
        ) : (
          <div className="city-results">
            {filtered(allCities).length === 0 ? <p className="city-no-result">No cities found for "{query}"</p> : filtered(allCities).map(renderCityRow)}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- TRAVELLERS POPUP ---------------- */

const TravellersPopup = ({ travellers, setTravellers, cabinClass, setCabinClass, onClose }) => {
  const total = travellers.adults + travellers.children + travellers.infants;
  const adjust = (type, delta) => {
    setTravellers((prev) => {
      const next = { ...prev, [type]: Math.max(type === "adults" ? 1 : 0, prev[type] + delta) };
      if (next.adults + next.children + next.infants > 9) return prev;
      return next;
    });
  };

  return (
    <div className="travellers-popup" onClick={(e) => e.stopPropagation()}>
      <div className="travellers-popup-header">
        <span>Travellers & Class</span>
        <button className="city-popup-close" onClick={onClose}><X size={16} /></button>
      </div>
      <div className="traveller-rows">
        {[{ key: "adults", label: "Adults", sub: "12 yrs and above" }, { key: "children", label: "Children", sub: "2 – 11 yrs" }, { key: "infants", label: "Infants", sub: "Under 2 yrs" }].map(({ key, label, sub }) => (
          <div key={key} className="traveller-row">
            <div className="traveller-row-info">
              <span className="traveller-label">{label}</span>
              <span className="traveller-sub">{sub}</span>
            </div>
            <div className="traveller-counter">
              <button className="counter-btn" onClick={() => adjust(key, -1)} disabled={travellers[key] <= (key === "adults" ? 1 : 0)}>−</button>
              <span className="counter-value">{travellers[key]}</span>
              <button className="counter-btn" onClick={() => adjust(key, 1)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cabin-section">
        <p className="cabin-label">Cabin Class</p>
        <div className="cabin-options">
          {cabinClasses.map((cls) => (
            <button key={cls} className={`cabin-btn${cabinClass === cls ? " active" : ""}`} onClick={() => setCabinClass(cls)}>{cls}</button>
          ))}
        </div>
      </div>
      <div className="travellers-popup-footer">
        <span className="traveller-total-note">{total} Traveller{total !== 1 ? "s" : ""} · {cabinClass}</span>
        <button className="travellers-done-btn" onClick={onClose}>Apply</button>
      </div>
    </div>
  );
};

/* ---------------- FLIGHT FORM ---------------- */

const FlightForm = ({ activeTab, selectedFare, setSelectedFare }) => {
  const [fromCity, setFromCity] = useState(domesticCities[0]);
  const [toCity,   setToCity]   = useState(domesticCities[1]);
  const [showFromPopup,      setShowFromPopup]      = useState(false);
  const [showToPopup,        setShowToPopup]        = useState(false);
  const [showTravellers,     setShowTravellers]     = useState(false);

  const [startDate, setStartDate] = useState(new Date());
  const defaultReturn = new Date();
  defaultReturn.setDate(defaultReturn.getDate() + 7);
  const [endDate, setEndDate] = useState(defaultReturn);

  const [travellers, setTravellers] = useState({ adults: 1, children: 0, infants: 0 });
  const [cabinClass, setCabinClass] = useState("Economy");

  const totalTravellers = travellers.adults + travellers.children + travellers.infants;
  
  const navigate = useNavigate();

  const handleSearchClick = () => {
    navigate('/booking', {
      state: {
        from: fromCity.city,
        to: toCity.city,
        departureDate: startDate,
        returnDate: activeTab === 'round-trip' ? endDate : null,
        travellers,
        cabinClass,
        fareType: selectedFare
      }
    });
  };

  const swapCities = (e) => {
    e.stopPropagation();
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const fromRef  = useRef(null);
  const toRef    = useRef(null);
  const travRef  = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (fromRef.current && !fromRef.current.contains(e.target))  setShowFromPopup(false);
      if (toRef.current   && !toRef.current.contains(e.target))    setShowToPopup(false);
      if (travRef.current && !travRef.current.contains(e.target))  setShowTravellers(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const CustomDateInput = forwardRef(({ onClick, labelText, date }, ref) => (
    <div className="form-group date-group" onClick={onClick} ref={ref} style={{ cursor: "pointer" }}>
      <span className="label">{labelText} <ChevronDown size={14} /></span>
      <h2 className="date">{date ? format(date, "dd MMM") : ""} <span className="year">{date ? format(date, "yy") : ""}</span></h2>
      <p className="day">{date ? format(date, "EEEE") : ""}</p>
    </div>
  ));

  return (
    <div style={{ position: "relative", paddingBottom: "30px" }}>
      <div className="flight-form">
        {/* FROM */}
        <div className="form-group" ref={fromRef} style={{ position: "relative" }} onClick={() => { setShowFromPopup(true); setShowToPopup(false); setShowTravellers(false); }}>
          <span className="label">From</span>
          <h2 className="city">{fromCity.city}</h2>
          <p className="airport">{fromCity.code} · {fromCity.airport}</p>
          {showFromPopup && <CityPopup title="Select Departure City" excludeCity={toCity.city} onSelect={(d) => { setFromCity(d); setShowFromPopup(false); }} onClose={() => setShowFromPopup(false)} />}
        </div>

        {/* SWAP */}
        <div className="swap-icon-container" onClick={swapCities}>
          <div className="swap-icon"><ArrowRightLeft size={16} color="#008cff" /></div>
        </div>

        {/* TO */}
        <div className="form-group" ref={toRef} style={{ position: "relative" }} onClick={() => { setShowToPopup(true); setShowFromPopup(false); setShowTravellers(false); }}>
          <span className="label">To</span>
          <h2 className="city">{toCity.city}</h2>
          <p className="airport">{toCity.code} · {toCity.airport}</p>
          {showToPopup && <CityPopup title="Select Destination City" excludeCity={fromCity.city} onSelect={(d) => { setToCity(d); setShowToPopup(false); }} onClose={() => setShowToPopup(false)} />}
        </div>

        {/* DEPARTURE DATE */}
        <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} customInput={<CustomDateInput labelText="Departure" date={startDate} />} popperClassName="z-[9999]" />

        {/* RETURN DATE */}
        {activeTab === "one-way" ? (
          <div className="form-group">
            <span className="label">Return</span>
            <p className="return-placeholder">Tap to add a return date</p>
          </div>
        ) : (
          <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} customInput={<CustomDateInput labelText="Return" date={endDate} />} popperClassName="z-[9999]" />
        )}

        {/* TRAVELLERS */}
        <div className="form-group" ref={travRef} style={{ position: "relative" }} onClick={() => { setShowTravellers(!showTravellers); setShowFromPopup(false); setShowToPopup(false); }}>
          <span className="label">Travellers & Class <ChevronDown size={14} /></span>
          <h2 className="travellers-group">{totalTravellers} <span className="small-text">Traveller{totalTravellers !== 1 ? "s" : ""}</span></h2>
          <p className="class">{cabinClass}</p>
          {showTravellers && <TravellersPopup travellers={travellers} setTravellers={setTravellers} cabinClass={cabinClass} setCabinClass={setCabinClass} onClose={() => setShowTravellers(false)} />}
        </div>
      </div>
      
<SpecialFares 
  selectedFare={selectedFare}
  setSelectedFare={setSelectedFare}
/>
      
      {/* SEARCH/HISTORY BUTTONS (Floating at the bottom level) */}
      <div className="search-btn-container" style={{ display: 'flex', gap: '20px' }}>
        <button 
          className="search-btn"
          style={{ padding: '14px 40px', background: 'linear-gradient(to right, #4facfe, #0066ff)' }}
          onClick={handleSearchClick}
        >
          BOOKING
        </button>
        <button 
          className="search-btn"
          style={{ padding: '14px 40px', background: 'linear-gradient(135deg, #7e22ce, #9333ea)', boxShadow: '0 8px 20px rgba(147, 51, 234, 0.3)' }}
          onClick={() => navigate('/history')}
        >
          HISTORY
        </button>
      </div>
    </div>
  );
};

export default FlightForm;
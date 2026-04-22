import React from 'react';

const SpecialFares = ({ selectedFare, setSelectedFare }) => {

  const fares = [
    { id: 'regular', label: 'Regular', sub: 'Fares' },
    { id: 'student', label: 'Student', sub: 'Fares' },
    { id: 'senior', label: 'Senior Citizen', sub: 'Fares' },
    { id: 'armed', label: 'Armed Forces', sub: 'Fares' },
    { id: 'doctor', label: 'Doctor and Nurses', sub: 'Fares' }
  ];

  return (
    <div className="special-fares">
      
      <div className="fares-header">
        <span className="fares-label">Select a special fare</span>
        <span className="badge">EXTRA SAVINGS</span>
      </div>

      <div className="fares-options">
        {fares.map(fare => (
          <div 
            key={fare.id}
            className={`fare-option ${selectedFare === fare.id ? 'active' : ''}`}
            onClick={() => setSelectedFare(fare.id)}
          >
            
            <div className="radio-circle">
              {selectedFare === fare.id && <div className="radio-fill"></div>}
            </div>

            <div className="fare-text">
              <span className="primary-text">{fare.label}</span>
              <span className="secondary-text">{fare.sub}</span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default SpecialFares;
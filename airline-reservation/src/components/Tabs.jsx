import React from 'react';

const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'one-way', label: 'ONE WAY' },
    { id: 'round-trip', label: 'ROUND TRIP' },
    { id: 'multi-city', label: 'MULTI CITY' }
  ];

  return (
    <div className="tabs-container">
      <div className="trip-type-tabs">
        {tabs.map((tab) => (
          <div 
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <div className="radio-circle">
              {activeTab === tab.id && <div className="radio-fill"></div>}
            </div>
            <span>{tab.label}</span>
          </div>
        ))}
      </div>
      <div className="booking-status">
        <span>Book International and Domestic Flights</span>
      </div>
    </div>
  );
};

export default Tabs;

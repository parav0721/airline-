import React, { useState } from 'react';
import Tabs from '../components/Tabs';
import FlightForm from '../components/FlightForm';
import OffersGrid from '../components/OffersGrid';
import Footer from '../components/Footer';

const Home = () => {
  const [activeTab, setActiveTab] = useState('one-way');
  const [selectedFare, setSelectedFare] = useState("regular");

  return (
    <div className="home-wrapper">
      <div className="content-wrapper">
        <div className="hero-section">
          <div className="search-widget-container">
            <div className="search-widget">
              <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
              <FlightForm
                activeTab={activeTab}
                selectedFare={selectedFare}
                setSelectedFare={setSelectedFare}
              />
            </div>
          </div>
        </div>
        <OffersGrid />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
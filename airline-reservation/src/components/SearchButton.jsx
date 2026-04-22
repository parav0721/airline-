import React from 'react';

const SearchButton = () => {
  const handleSearch = () => {
    alert("Searching for flights... Enjoy your trip!");
  };

  return (
    <div className="search-btn-container">
      <button className="search-btn" onClick={handleSearch}>SEARCH</button>
    </div>
  );
};

export default SearchButton;

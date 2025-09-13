import React from 'react';
import './SearchInput.css';

function SearchInput() {
  return (
    <div className="search-container">
      <input type="text" placeholder="Prompt" className="search-input" />
    </div>
  );
}

export default SearchInput;

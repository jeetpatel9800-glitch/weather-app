import React, { useState } from 'react';
import '../style.css';

function SearchBar({ onSearch, isLoading }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue);
      setInputValue('');
    }
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="search-wrapper">
        <input
          type="text"
          className="search-input"
          placeholder="Search for a city..."
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          aria-label="Search for a city"
        />
        <button
          type="submit"
          className="search-button"
          disabled={isLoading}
          aria-label="Search weather"
        >
          {isLoading ? '🔄 Searching...' : '🔍 Search'}
        </button>
      </div>
    </form>
  );
}

export default SearchBar;

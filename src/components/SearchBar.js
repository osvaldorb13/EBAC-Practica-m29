import React, { useState } from "react";

const SearchBar = ({ setSearchQuery }) => {
  const [inputValue, setInputValue] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(inputValue);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch}>
        <input
          className="search-bar-input"
          type="text"
          placeholder="Buscar un artista..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className="add-button" type="submit">
          Buscar
        </button>
      </form>
    </div>
  );
};

export default SearchBar;

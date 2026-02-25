import React, { useState, useCallback, useEffect } from 'react';
import { useApi } from '../context/ApiContext';
import '../styles/SearchBar.css';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const { search, clearSearch, searchResults } = useApi();
  const [debounceTimer, setDebounceTimer] = useState(null);

  useEffect(() => {
    if (debounceTimer) clearTimeout(debounceTimer);

    if (query) {
      const timer = setTimeout(() => {
        search(query);
      }, 300);
      setDebounceTimer(timer);
    } else {
      clearSearch();
    }

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [query, search, clearSearch]);

  const handleClear = () => {
    setQuery('');
    clearSearch();
  };

  const resultCount = searchResults?.length || 0;

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="🔍 Buscar specs e tasks..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
        title="Busca em specs, tasks e documentação"
      />
      {query && (
        <>
          {resultCount > 0 && (
            <span className="result-count">{resultCount}</span>
          )}
          <button onClick={handleClear} className="clear-button">
            ✕
          </button>
        </>
      )}
    </div>
  );
};

export default SearchBar;

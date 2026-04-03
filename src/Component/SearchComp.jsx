import React, { useState, useEffect, useRef, useCallback } from 'react';
// import debounce from 'lodash/debounce';
import useDebounce from './useDebounce';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { API_ROOT } from '../apiconfig';

// Debounced function for handling outside click (no need to debounce here)
const handleClickOutside = (event, setIsOpen, setSearchQuery, searchContainerRef) => {
  if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
    setIsOpen(false);
    setSearchQuery("");
  }
};


export const SearchComp = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const searchContainerRef = useRef(null);
  // const [query, setQuery] = useState('');


  // Debounced function for fetching search results
  const debouncedFetch = useDebounce(async (query) => {
    if (!query) {
      setSearchResults([]); // Clear results if no query
      return;
    }

    try {
      const response = await fetch(`${API_ROOT}/api/post/navsearch/${query}`);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();

      // Only update if query matches to avoid stale state
      if (query === searchQuery.trim()) {
        setSearchResults(data?.postData || []);
      }
    } catch (error) {
      setSearchResults([]); // Clear results on error
      console.error("Error fetching data:", error);
    }
  }, 300); // Debounce delay of 300ms

  // Optimize debounced fetch with useCallback to avoid re-creating it on every render
  const debouncedSearch = useCallback(
    (query) => debouncedFetch(query, setSearchResults, searchQuery),
    [searchQuery,debouncedFetch] 
  );

  // Handle search submit action
  const handleSearchSubmit = () => {
    window.location.href = searchQuery.trim() === ""
      ? "/search/all/latest"
      : `/search/all/${searchQuery}`;
  };

  // Handle key press for Enter
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearchSubmit();
    }
  };



  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [debouncedSearch, searchQuery]); 

  // Handle click outside to close search box
  useEffect(() => {
    const handleClick = (event) => handleClickOutside(event, setIsOpen, setSearchQuery, searchContainerRef);
    document.body.addEventListener('click', handleClick);

    return () => {
      document.body.removeEventListener('click', handleClick);
    };
  }, []);

  // Toggle the search input visibility
  const toggleSearch = () => setIsOpen((prevIsOpen) => !prevIsOpen);

  // Handle search icon click
  const handleSearchIconClick = (e) => {
    e.stopPropagation();
    if (isOpen) {
      handleSearchSubmit();
    } else {
      toggleSearch();
    }
  };

  // Memoize search result items to prevent unnecessary re-renders
  const SearchResultItem = React.memo(({ result }) => (
    <a href={`/${result?.cat_slug}/${result?.post_name}`} key={result.id}>
      <li className="searchField borderB hoverHead text-black">
        {result?.post_title}
      </li>
    </a>
  ));

  return (
    <div className="search-container mt-1" ref={searchContainerRef}>
      {isOpen ? (
        <input
          type="text"
          placeholder="Search Here"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={handleKeyPress}
        />
      ) : (
        <FaSearch className="search-icon" onClick={handleSearchIconClick} />
      )}
      {isOpen && <FaTimes className="close-icon" onClick={toggleSearch} />}

      {isOpen && searchQuery && (
        <div className="searchMainBox">
          <ul className="searchBox">
            {searchResults?.length > 0 ? (
              searchResults.map((result) => (
                <SearchResultItem result={result} key={result.id} />
              ))
            ) : (
              <li className="searchField borderB hoverHead notFound text-black">
                No Result
              </li>
            )}
            {searchResults?.length > 0 && (
              <a href={`/search/all/${searchQuery}`} className="allResult">
                View All Results
              </a>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

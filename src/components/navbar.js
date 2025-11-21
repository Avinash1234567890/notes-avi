import React, { useState } from 'react';
import '../styles/navbar.css';

const Navbar = ({ searchQuery, setSearchQuery, viewMode, setViewMode }) => {
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleNewNote = () => {
    console.log('New note clicked');
    // TODO: Implement new note functionality
  };

  const handleFolderClick = () => {
    console.log('Folder clicked');
    // TODO: Implement folder functionality
  };

  const handleSearch = () => {
    console.log('Search for:', searchQuery);
    // TODO: Implement search functionality
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'card' ? 'list' : 'card');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">My Notes</h1>
        
        <div className="navbar-center">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <button className="search-btn" onClick={handleSearch}>
              <img src="/icons/search.svg" alt="Search" className="icon" />
            </button>
          </div>
        </div>

        <div className="navbar-actions">
          <button 
            className="icon-btn" 
            onClick={toggleViewMode} 
            title={viewMode === 'card' ? 'Switch to List View' : 'Switch to Card View'}
          >
            <img src="/icons/card.svg" alt="Toggle View" className="icon" />
          </button>
          <button className="icon-btn" onClick={handleNewNote} title="New Note">
            <img src="/icons/new.svg" alt="New Note" className="icon" />
          </button>
          <button className="icon-btn" onClick={handleFolderClick} title="Folders">
            <img src="/icons/folder.svg" alt="Folders" className="icon" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
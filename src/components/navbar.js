import React, { useState, useEffect } from 'react';
import '../styles/navbar.css';
import { getFolderTheme } from '../utils/themes';
import { getColorFilter } from '../utils/colorFilters';

const Navbar = ({ searchQuery, setSearchQuery, viewMode, setViewMode, folders, selectedFolder, setSelectedFolder, onCreateFolder }) => {
  const [showFolderDropdown, setShowFolderDropdown] = useState(false);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleNewNote = () => {
    console.log('New note clicked');
    // TODO: Implement new note functionality
  };

  const handleFolderClick = () => {
    setShowFolderDropdown(!showFolderDropdown);
  };

  const handleSearch = () => {
    // Search is already happening in real-time through handleSearchChange
    // This function can be used for additional search actions like analytics
    console.log('Search executed for:', searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
    if (e.key === 'Escape') {
      setSearchQuery('');
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleFolderSelect = (folder) => {
    if (folder === 'new-folder') {
      const newFolderName = prompt('Enter folder name:');
      if (newFolderName && newFolderName.trim()) {
        onCreateFolder(newFolderName.trim());
      }
    } else {
      setSelectedFolder(folder === selectedFolder ? null : folder);
    }
    setShowFolderDropdown(false);
  };

  // Close dropdown when clicking outside
  const handleDocumentClick = (e) => {
    if (!e.target.closest('.folder-container')) {
      setShowFolderDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  const toggleViewMode = () => {
    setViewMode(viewMode === 'card' ? 'list' : 'card');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-title-section">
          <h1 className="navbar-title">My Notes</h1>
          {selectedFolder && (
            <span className="selected-folder-indicator">
              <img src="/icons/folder.svg" alt="Folder" className="folder-indicator-icon" />
              {selectedFolder}
            </span>
          )}
        </div>
        
        <div className="navbar-center">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyPress={handleKeyPress}
            />
            {searchQuery && (
              <button className="clear-btn" onClick={clearSearch} title="Clear search">
                <span className="clear-icon">×</span>
              </button>
            )}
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
          <div className="folder-container">
            <button 
              className={`icon-btn ${showFolderDropdown ? 'active' : ''}`} 
              onClick={handleFolderClick} 
              title="Folders"
            >
              <img src="/icons/folder.svg" alt="Folders" className="icon" />
            </button>
            {showFolderDropdown && (
              <div className="folder-dropdown">
                <div 
                  className="folder-item new-folder"
                  onClick={() => handleFolderSelect('new-folder')}
                >
                  <span className="folder-icon">+</span>
                  New Folder
                </div>
                <div className="folder-divider"></div>
                {folders.map(folder => {
                  const theme = getFolderTheme(folder);
                  const iconFilter = getColorFilter(theme.primary);
                  return (
                    <div 
                      key={folder}
                      className={`folder-item ${selectedFolder === folder ? 'selected' : ''}`}
                      onClick={() => handleFolderSelect(folder)}
                      style={{
                        '--folder-color': theme.primary,
                        '--folder-bg': theme.secondary,
                        '--folder-border': theme.border
                      }}
                    >
                      <img 
                        src="/icons/folder.svg" 
                        alt="Folder" 
                        className="folder-svg-icon themed-folder-icon" 
                        style={{ filter: iconFilter }}
                      />
                      {folder}
                      {selectedFolder === folder && <span className="selected-indicator">✓</span>}
                    </div>
                  );
                })}
                {folders.length === 0 && (
                  <div className="folder-item disabled">
                    No folders yet
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
import React, { useState, useEffect } from 'react';
import '../styles/editmodal.css';
import { getFolderTheme } from '../utils/themes';
import { getColorFilter } from '../utils/colorFilters';

const EditModal = ({ note, isOpen, onClose, onSave, folders }) => {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [folder, setFolder] = useState('');
  const [showFolderDropdown, setShowFolderDropdown] = useState(false);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setText(note.content || '');
      setFolder(note.folder || '');
    } else {
      setTitle('');
      setText('');
      setFolder('');
    }
  }, [note]);

  const handleSave = () => {
    if (title.trim() || text.trim()) {
      onSave({
        ...note,
        title: title.trim() || 'Untitled Note',
        content: text.trim(), // Changed from 'text' to 'content'
        folder: folder || 'General',
        updated_at: new Date().toISOString() // Changed from 'updatedAt' to 'updated_at'
      });
      onClose();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSave();
    }
  };

  const handleFolderSelect = (selectedFolder) => {
    setFolder(selectedFolder);
    setShowFolderDropdown(false);
  };

  const handleDropdownToggle = () => {
    setShowFolderDropdown(!showFolderDropdown);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showFolderDropdown && !event.target.closest('.custom-dropdown-container')) {
        setShowFolderDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFolderDropdown]);

  const theme = getFolderTheme(folder);

  if (!isOpen) return null;

  return (
    <div className="edit-modal-overlay" onClick={onClose}>
      <div 
        className="edit-modal" 
        onClick={(e) => e.stopPropagation()}
        style={{
          '--theme-primary': theme.primary,
          '--theme-secondary': theme.secondary,
          '--theme-accent': theme.accent,
          '--theme-border': theme.border
        }}
      >
        <div className="edit-modal-header">
          <h2>Edit Note</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="edit-modal-body">
          <div className="form-group">
            <label htmlFor="note-title">Title</label>
            <input
              id="note-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title..."
              onKeyPress={handleKeyPress}
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="note-folder">Folder</label>
            <div className="custom-dropdown-container">
              <button
                type="button"
                className="custom-dropdown-button"
                onClick={handleDropdownToggle}
              >
                <div className="dropdown-button-content">
                  {folder ? (
                    <>
                      <img 
                        src="/icons/folder.svg" 
                        alt="Folder" 
                        className="dropdown-folder-icon"
                        style={{ 
                          filter: folder ? getColorFilter(getFolderTheme(folder).primary) : 'brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(346deg) brightness(104%) contrast(97%)'
                        }}
                      />
                      {folder}
                    </>
                  ) : (
                    <>
                      <img 
                        src="/icons/folder.svg" 
                        alt="Folder" 
                        className="dropdown-folder-icon"
                        style={{ filter: 'brightness(0) saturate(100%) invert(50%)' }}
                      />
                      Select folder...
                    </>
                  )}
                </div>
                <span className="dropdown-arrow">▼</span>
              </button>
              
              {showFolderDropdown && (
                <div className="custom-dropdown-menu">
                  <div 
                    className="custom-dropdown-item"
                    onClick={() => handleFolderSelect('')}
                  >
                    <img 
                      src="/icons/folder.svg" 
                      alt="Folder" 
                      className="dropdown-folder-icon"
                      style={{ filter: 'brightness(0) saturate(100%) invert(50%)' }}
                    />
                    No folder
                  </div>
                  {folders.map(folderOption => {
                    const folderTheme = getFolderTheme(folderOption);
                    return (
                      <div 
                        key={folderOption}
                        className="custom-dropdown-item"
                        onClick={() => handleFolderSelect(folderOption)}
                      >
                        <img 
                          src="/icons/folder.svg" 
                          alt="Folder" 
                          className="dropdown-folder-icon"
                          style={{ filter: getColorFilter(folderTheme.primary) }}
                        />
                        {folderOption}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="note-text">Content</label>
            <textarea
              id="note-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your note content here..."
              rows="10"
              onKeyPress={handleKeyPress}
            />
          </div>
        </div>

        <div className="edit-modal-footer">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;

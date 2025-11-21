import React, { useState, useEffect, useRef } from 'react';
import '../styles/editmodal.css'; // We can reuse the same styling
import { getFolderTheme } from '../utils/themes';
import { getColorFilter } from '../utils/colorFilters';

const CreateNoteModal = ({ isOpen, onClose, onSave, folders }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [folder, setFolder] = useState('General');
  const [showFolderDropdown, setShowFolderDropdown] = useState(false);
  const modalRef = useRef(null);
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Reset form when modal opens
      setTitle('');
      setContent('');
      setFolder('General');
      // Focus the title input for better UX
      setTimeout(() => titleInputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSave = () => {
    if (title.trim() || content.trim()) {
      const newNoteData = {
        title: title.trim() || 'Untitled Note',
        content: content.trim(),
        folder: folder || 'General',
      };
      onSave(newNoteData);
    } else {
      // If both are empty, just close the modal without saving
      onClose();
    }
  };

  // Handle Escape key and Ctrl/Cmd+Enter shortcut
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, title, content, folder]);

  const handleDropdownToggle = () => {
    setShowFolderDropdown(!showFolderDropdown);
  };

  const handleFolderSelect = (selectedFolder) => {
    setFolder(selectedFolder);
    setShowFolderDropdown(false);
  };

  // Handle clicking outside the modal to close
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  if (!isOpen) return null;

  // Find the full folder object based on the name
  const currentFolderObject = folders.find(f => f.name === folder) || folders.find(f => f.name === 'General') || {};
  const currentFolderTheme = getFolderTheme(currentFolderObject);
  const folderIconFilter = getColorFilter(currentFolderTheme.primary);

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef}>
        <input
          ref={titleInputRef}
          type="text"
          className="modal-title-input"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <div className="custom-dropdown-container modal-folder-selector">
          <button className="custom-dropdown-button" onClick={handleDropdownToggle}>
            <img 
              src="/icons/folder.svg" 
              alt="Folder" 
              className="folder-svg-icon"
              style={{ filter: folderIconFilter }}
            />
            <span>{folder || 'Select Folder'}</span>
            <span className="dropdown-arrow">▼</span>
          </button>
          {showFolderDropdown && (
            <div className="custom-dropdown-menu">
              {folders.map(f => {
                const theme = getFolderTheme(f);
                const iconFilter = getColorFilter(theme.primary);
                return (
                  <div 
                    key={f.id} 
                    className="custom-dropdown-item" 
                    onClick={() => handleFolderSelect(f.name)}
                  >
                    <img 
                      src="/icons/folder.svg" 
                      alt="" 
                      className="folder-svg-icon" 
                      style={{ filter: iconFilter }}
                    />
                    {f.name}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <textarea
          className="modal-text-input"
          placeholder="Start writing..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
        <div className="modal-footer">
          <div className="modal-actions">
            <button className="modal-icon-btn" onClick={onClose} title="Cancel">
              <img src="/icons/x.svg" alt="Cancel" className="modal-action-icon" />
            </button>
            <button className="modal-icon-btn primary" onClick={handleSave} title="Save Note">
              <img src="/icons/check.svg" alt="Save" className="modal-action-icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateNoteModal;

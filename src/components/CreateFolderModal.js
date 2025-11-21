import React, { useState, useEffect, useRef } from 'react';
import '../styles/editmodal.css'; // Reusing the same styles for consistency

const CreateFolderModal = ({ isOpen, onClose, onSave }) => {
  const [folderName, setFolderName] = useState('');
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setFolderName(''); // Reset input when modal opens
      setTimeout(() => inputRef.current?.focus(), 100); // Focus input
    }
  }, [isOpen]);

  const handleSave = () => {
    if (folderName.trim()) {
      onSave(folderName.trim());
    }
  };

  // Handle Escape and Enter keys
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'Enter') {
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, folderName]);

  // Handle clicking outside to close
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

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef} style={{ maxWidth: '480px' }}>
        <h2 className="modal-header-title">Create New Folder</h2>
        <input
          ref={inputRef}
          type="text"
          className="modal-title-input"
          placeholder="Enter folder name..."
          value={folderName}
          onChange={(e) => setFolderName(e.target.value)}
        />
        <div className="modal-footer" style={{ justifyContent: 'flex-end' }}>
          <div className="modal-actions">
            <button className="modal-icon-btn" onClick={onClose} title="Cancel">
              <img src="/icons/x.svg" alt="Cancel" className="modal-action-icon" />
            </button>
            <button className="modal-icon-btn primary" onClick={handleSave} title="Create Folder">
              <img src="/icons/check.svg" alt="Create" className="modal-action-icon" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateFolderModal;

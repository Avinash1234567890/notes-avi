import React, { useState, useEffect, useRef } from 'react';
import { colorThemes } from '../utils/themes';
import '../styles/editmodal.css';

const EditFolderModal = ({ isOpen, onClose, onSave, onDelete, folder }) => {
  const [folderName, setFolderName] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (folder) {
      setFolderName(folder.name);
      setSelectedTheme(folder.theme || 'default');
      setShowDeleteConfirm(false); // Reset on new folder
    }
  }, [folder]);

  const handleSave = () => {
    if (folderName.trim()) {
      onSave(folder.id, { name: folderName.trim(), theme: selectedTheme });
    }
  };

  const handleDeleteConfirm = () => {
    onDelete(folder.id, folder.name);
  };

  const openDeleteConfirm = () => {
    if (folder.name !== 'General') {
      setShowDeleteConfirm(true);
    }
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        if (showDeleteConfirm) {
          setShowDeleteConfirm(false);
        } else {
          onClose();
        }
      }
      if (e.key === 'Enter' && !showDeleteConfirm) handleSave();
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isOpen, folderName, selectedTheme, showDeleteConfirm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) onClose();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  if (!isOpen || !folder) return null;

  const isGeneralFolder = folder.name === 'General';

  return (
    <div className="modal-overlay">
      <div className="modal-content" ref={modalRef} style={{ maxWidth: '520px' }}>
        <h2 className="modal-header-title">Edit Folder</h2>
        
        <div className="form-group">
          <label htmlFor="folderName">Folder Name</label>
          <input
            id="folderName"
            type="text"
            className="modal-title-input"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
            disabled={isGeneralFolder}
          />
        </div>

        <div className="form-group">
          <label>Theme Color</label>
          <div className="theme-palette">
            {Object.entries(colorThemes).map(([themeName, theme]) => (
              <div
                key={themeName}
                className={`theme-swatch ${selectedTheme === themeName ? 'selected' : ''}`}
                style={{ backgroundColor: theme.primary }}
                onClick={() => setSelectedTheme(themeName)}
                title={themeName}
              ></div>
            ))}
          </div>
        </div>

        {showDeleteConfirm ? (
          <div className="modal-footer">
            <div className="delete-confirm full-width">
              <span className="delete-confirm-label">Delete this folder? Notes will be moved to 'General'.</span>
              <div className="modal-actions">
                <button className="modal-icon-btn" onClick={() => setShowDeleteConfirm(false)} title="Cancel Delete">
                  <img src="/icons/x.svg" alt="Cancel" className="modal-action-icon" />
                </button>
                <button className="modal-icon-btn danger" onClick={handleDeleteConfirm} title="Confirm Delete">
                  <img src="/icons/check.svg" alt="Confirm" className="modal-action-icon" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="modal-footer">
            {!isGeneralFolder && (
              <button className="modal-icon-btn" onClick={openDeleteConfirm} title="Delete Folder">
                <img src="/icons/delete.svg" alt="Delete" className="modal-action-icon" />
              </button>
            )}
            <button className="modal-icon-btn primary" onClick={handleSave} title="Save Changes">
              <img src="/icons/check.svg" alt="Save" className="modal-action-icon" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditFolderModal;

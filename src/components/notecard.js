import React from 'react';
import '../styles/notecard.css';
import { getFolderTheme } from '../utils/themes';

const NoteCard = ({ note, folder, onEdit, onDelete }) => {
  const { title, content, created_at, updated_at } = note;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const theme = getFolderTheme(folder);

  const cardStyle = {
    '--theme-primary': theme.primary,
    '--theme-secondary': theme.secondary,
    '--theme-accent': theme.accent,
    '--theme-border': theme.border,
    '--theme-gradient': theme.gradient,
    '--theme-shadow': theme.shadow
  };

  return (
    <div className="notecard" style={cardStyle}>
      <div className="notecard-header">
        <div className="notecard-title-section">
          <h3 className="notecard-title">{title || 'Untitled Note'}</h3>
          <span className="notecard-folder">{folder?.name || 'General'}</span>
        </div>
        <div className="notecard-actions">
          <button className="action-btn edit-btn" onClick={onEdit} title="Edit Note">
            <img src="/icons/edit.svg" alt="Edit" className="action-icon" />
          </button>
          <button className="action-btn delete-btn" onClick={onDelete} title="Delete Note">
            <img src="/icons/delete.svg" alt="Delete" className="action-icon" />
          </button>
        </div>
      </div>
      <div className="notecard-content">
        <p>{content || 'No content yet...'}</p>
      </div>
      <div className="notecard-footer">
        <div className="notecard-dates">
          <div className="date-item">
            <span className="date-label">Created:</span>
            <span className="date-value">{formatDate(created_at)}</span>
          </div>
          <div className="date-item">
            <span className="date-label">Updated:</span>
            <span className="date-value">{formatDate(updated_at)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
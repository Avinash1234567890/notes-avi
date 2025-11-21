import React from 'react';
import '../styles/notelist.css';
import { getFolderTheme } from '../utils/themes';

const NoteList = ({ title, text, folder, createdAt, updatedAt, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric'
    });
  };

  const theme = getFolderTheme(folder);

  const listStyle = {
    '--theme-primary': theme.primary,
    '--theme-secondary': theme.secondary,
    '--theme-accent': theme.accent,
    '--theme-border': theme.border,
    '--theme-gradient': theme.gradient,
    '--theme-shadow': theme.shadow
  };

  return (
    <div className="note-list-item" style={listStyle}>
      <div className="note-list-content">
        <div className="note-list-title">{title || 'Untitled Note'}</div>
        <div className="note-list-folder">
          <span className="folder-badge-list">{folder || 'General'}</span>
        </div>
        <div className="note-list-date">{formatDate(updatedAt)}</div>
      </div>
      <div className="note-list-actions">
        <button className="action-btn-list edit-btn-list" onClick={onEdit} title="Edit Note">
          <img src="/icons/edit.svg" alt="Edit" className="action-icon-list" />
        </button>
        <button className="action-btn-list delete-btn-list" onClick={onDelete} title="Delete Note">
          <img src="/icons/delete.svg" alt="Delete" className="action-icon-list" />
        </button>
      </div>
    </div>
  );
};

export default NoteList;

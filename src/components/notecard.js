import React from 'react';
import '../styles/notecard.css';

const NoteCard = ({ title, content, date, onEdit, onDelete }) => {
  return (
    <div className="notecard">
      <div className="notecard-header">
        <h3 className="notecard-title">{title || 'Untitled Note'}</h3>
        <div className="notecard-actions">
          <button className="edit-btn" onClick={onEdit}>Edit</button>
          <button className="delete-btn" onClick={onDelete}>Delete</button>
        </div>
      </div>
      <div className="notecard-content">
        <p>{content || 'No content yet...'}</p>
      </div>
      <div className="notecard-footer">
        <span className="notecard-date">{date}</span>
      </div>
    </div>
  );
};

export default NoteCard;
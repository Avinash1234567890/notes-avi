import React, { useState } from 'react';
import NoteCard from './notecard';
import '../styles/page.css';

const Page = () => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Welcome to Notes App',
      content: 'This is your first note! Click "New Note" to create more.',
      date: new Date().toLocaleDateString()
    },
    {
      id: 2,
      title: 'Sample Note',
      content: 'You can edit or delete this note using the buttons in the top right corner.',
      date: new Date().toLocaleDateString()
    }
  ]);

  const handleEdit = (id) => {
    console.log('Edit note with id:', id);
    // TODO: Implement edit functionality
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div className="page">
      <div className="page-container">
        {notes.length === 0 ? (
          <div className="empty-state">
            <h2>No notes yet</h2>
            <p>Click "New Note" to create your first note!</p>
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                title={note.title}
                content={note.content}
                date={note.date}
                onEdit={() => handleEdit(note.id)}
                onDelete={() => handleDelete(note.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
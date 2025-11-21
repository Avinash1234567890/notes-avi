import React, { useState } from 'react';
import NoteCard from './notecard';
import NoteList from './notelist';
import '../styles/page.css';

const Page = ({ viewMode, searchQuery }) => {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Welcome to Notes App',
      text: 'This is your first note! Click "New Note" to create more. You can organize your notes into folders and track when they were created and last updated.',
      folder: 'Getting Started',
      createdAt: new Date('2024-11-21T10:00:00').toISOString(),
      updatedAt: new Date('2024-11-21T10:00:00').toISOString()
    },
    {
      id: 2,
      title: 'Sample Note',
      text: 'You can edit or delete this note using the buttons in the top right corner. Notes automatically track creation and modification times.',
      folder: 'Examples',
      createdAt: new Date('2024-11-21T09:30:00').toISOString(),
      updatedAt: new Date('2024-11-21T11:15:00').toISOString()
    },
    {
      id: 3,
      title: 'Project Ideas',
      text: 'Brainstorming session for new features: dark mode, search functionality, export options, and collaborative editing.',
      folder: 'Work',
      createdAt: new Date('2024-11-20T14:20:00').toISOString(),
      updatedAt: new Date('2024-11-21T08:45:00').toISOString()
    }
  ]);

  const handleEdit = (id) => {
    console.log('Edit note with id:', id);
    // TODO: Implement edit functionality
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Filter notes based on search query
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.folder.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredNotes.length === 0) {
    return (
      <div className="page">
        <div className="page-container">
          <div className="empty-state">
            <h2>No notes found</h2>
            <p>{searchQuery ? 'Try adjusting your search terms.' : 'Click "New Note" to create your first note!'}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-container">
        <div className={`notes-container ${viewMode === 'list' ? 'list-view' : 'card-view'}`}>
          {filteredNotes.map(note => (
            viewMode === 'card' ? (
              <NoteCard
                key={note.id}
                title={note.title}
                text={note.text}
                folder={note.folder}
                createdAt={note.createdAt}
                updatedAt={note.updatedAt}
                onEdit={() => handleEdit(note.id)}
                onDelete={() => handleDelete(note.id)}
              />
            ) : (
              <NoteList
                key={note.id}
                title={note.title}
                text={note.text}
                folder={note.folder}
                createdAt={note.createdAt}
                updatedAt={note.updatedAt}
                onEdit={() => handleEdit(note.id)}
                onDelete={() => handleDelete(note.id)}
              />
            )
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page;
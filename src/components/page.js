import React, { useState, useEffect } from 'react';
import NoteCard from './notecard';
import NoteList from './notelist';
import EditModal from './EditModal';
import '../styles/page.css';

const Page = ({ viewMode, searchQuery, selectedFolder, folders, onCreateNote }) => {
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

  const [editingNote, setEditingNote] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Handle create note request from parent
  useEffect(() => {
    if (onCreateNote) {
      const newNote = {
        id: Date.now(),
        title: '',
        text: '',
        folder: selectedFolder || 'General',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setEditingNote(newNote);
      setIsEditModalOpen(true);
    }
  }, [onCreateNote, selectedFolder]);

  const handleEdit = (id) => {
    const noteToEdit = notes.find(note => note.id === id);
    if (noteToEdit) {
      setEditingNote(noteToEdit);
      setIsEditModalOpen(true);
    }
  };

  const handleSaveEdit = (updatedNote) => {
    if (notes.find(note => note.id === updatedNote.id)) {
      // Update existing note
      setNotes(notes.map(note => 
        note.id === updatedNote.id ? updatedNote : note
      ));
    } else {
      // Add new note
      setNotes(prevNotes => [...prevNotes, updatedNote]);
    }
    setEditingNote(null);
    setIsEditModalOpen(false);
  };

  const handleCloseEdit = () => {
    setEditingNote(null);
    setIsEditModalOpen(false);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Filter notes based on search query and selected folder
  const filteredNotes = notes.filter(note => {
    // First filter by folder if one is selected
    if (selectedFolder && note.folder !== selectedFolder) {
      return false;
    }
    
    // Then filter by search query
    if (!searchQuery.trim()) return true; // Show all notes if search is empty
    
    const query = searchQuery.toLowerCase().trim();
    return (
      note.title.toLowerCase().includes(query) ||
      note.text.toLowerCase().includes(query) ||
      note.folder.toLowerCase().includes(query)
    );
  });

  // Sort filtered notes to show most relevant first
  const sortedNotes = filteredNotes.sort((a, b) => {
    if (!searchQuery.trim()) {
      // If no search query, sort by most recently updated
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    }
    
    const query = searchQuery.toLowerCase().trim();
    
    // Prioritize title matches over content matches
    const aInTitle = a.title.toLowerCase().includes(query);
    const bInTitle = b.title.toLowerCase().includes(query);
    
    if (aInTitle && !bInTitle) return -1;
    if (!aInTitle && bInTitle) return 1;
    
    // If both or neither have title matches, sort by update date
    return new Date(b.updatedAt) - new Date(a.updatedAt);
  });

  if (sortedNotes.length === 0) {
    return (
      <div className="page">
        <div className="page-container">
          <div className="empty-state">
            <h2>No notes found</h2>
            <p>
              {selectedFolder 
                ? `No notes found in "${selectedFolder}" folder.` 
                : searchQuery 
                  ? 'Try adjusting your search terms.' 
                  : 'Click "New Note" to create your first note!'
              }
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-container">
        <div className={`notes-container ${viewMode === 'list' ? 'list-view' : 'card-view'}`}>
          {sortedNotes.map(note => (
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
        
        <EditModal
          note={editingNote}
          isOpen={isEditModalOpen}
          onClose={handleCloseEdit}
          onSave={handleSaveEdit}
          folders={folders}
        />
      </div>
    </div>
  );
};

export default Page;
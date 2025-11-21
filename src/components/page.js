import React, { useState, useEffect } from 'react';
import NoteCard from './notecard';
import NoteList from './notelist';
import EditModal from './EditModal';
import '../styles/page.css';

const Page = ({ notes, viewMode, searchQuery, selectedFolder, folders, onUpdateNote, onDeleteNote }) => {
  const [editingNote, setEditingNote] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEdit = (id) => {
    const noteToEdit = notes.find(note => note.id === id);
    if (noteToEdit) {
      setEditingNote(noteToEdit);
      setIsEditModalOpen(true);
    }
  };

  const handleSaveEdit = async (updatedNote) => {
    try {
      // The EditModal now only handles updates
      if (updatedNote.id) {
        await onUpdateNote(updatedNote.id, updatedNote);
      }
    } catch (error) {
      console.error('Error saving note:', error);
      // You could add error handling UI here
    } finally {
      setEditingNote(null);
      setIsEditModalOpen(false);
    }
  };

  const handleCloseEdit = () => {
    setEditingNote(null);
    setIsEditModalOpen(false);
  };

  const handleDelete = async (id) => {
    try {
      await onDeleteNote(id);
    } catch (error) {
      console.error('Error deleting note:', error);
      // You could add error handling UI here
    }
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
      (note.title || '').toLowerCase().includes(query) ||
      (note.content || '').toLowerCase().includes(query) ||
      (note.folder || '').toLowerCase().includes(query)
    );
  });

  // Sort filtered notes to show most relevant first
  const sortedNotes = filteredNotes.sort((a, b) => {
    if (!searchQuery.trim()) {
      // If no search query, sort by most recently updated
      return new Date(b.updated_at) - new Date(a.updated_at);
    }
    
    const query = searchQuery.toLowerCase().trim();
    
    // Prioritize title matches over content matches
    const aInTitle = (a.title || '').toLowerCase().includes(query);
    const bInTitle = (b.title || '').toLowerCase().includes(query);
    
    if (aInTitle && !bInTitle) return -1;
    if (!aInTitle && bInTitle) return 1;
    
    // If both or neither have title matches, sort by update date
    return new Date(b.updated_at) - new Date(a.updated_at);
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
                text={note.content}
                folder={note.folder}
                createdAt={note.created_at}
                updatedAt={note.updated_at}
                onEdit={() => handleEdit(note.id)}
                onDelete={() => handleDelete(note.id)}
              />
            ) : (
              <NoteList
                key={note.id}
                title={note.title}
                text={note.content}
                folder={note.folder}
                createdAt={note.created_at}
                updatedAt={note.updated_at}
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
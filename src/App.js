import React, { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Page from './components/page';
import { notesService } from './services/notesService';
import { folderThemes, generateThemeForFolder } from './utils/themes';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [folders, setFolders] = useState([]);
  const [createNoteTrigger, setCreateNoteTrigger] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load notes from Supabase on component mount
  useEffect(() => {
    loadNotes();
  }, []);

  // Extract unique folders from notes
  useEffect(() => {
    const uniqueFolders = [...new Set(notes.map(note => note.folder))].sort();
    setFolders(uniqueFolders);
  }, [notes]);

  const loadNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await notesService.getAllNotes();
      setNotes(data);
    } catch (err) {
      setError('Failed to load notes');
      console.error('Error loading notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const addNote = async (noteData) => {
    try {
      const newNote = await notesService.createNote(noteData);
      setNotes(prevNotes => [newNote, ...prevNotes]);
      return newNote;
    } catch (err) {
      setError('Failed to create note');
      console.error('Error creating note:', err);
      throw err;
    }
  };

  const updateNote = async (id, noteData) => {
    try {
      const updatedNote = await notesService.updateNote(id, noteData);
      setNotes(prevNotes => 
        prevNotes.map(note => 
          note.id === id ? updatedNote : note
        )
      );
      return updatedNote;
    } catch (err) {
      setError('Failed to update note');
      console.error('Error updating note:', err);
      throw err;
    }
  };

  const deleteNote = async (id) => {
    try {
      await notesService.deleteNote(id);
      setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    } catch (err) {
      setError('Failed to delete note');
      console.error('Error deleting note:', err);
      throw err;
    }
  };

  const handleCreateFolder = (folderName) => {
    if (!folders.includes(folderName)) {
      // Generate a theme for the new folder if it doesn't exist
      if (!folderThemes[folderName]) {
        folderThemes[folderName] = generateThemeForFolder(folderName);
      }
    }
  };

  const handleCreateNote = () => {
    setCreateNoteTrigger(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="App">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {error && (
        <div className="error-banner" onClick={() => setError(null)}>
          {error} (Click to dismiss)
        </div>
      )}
      
      <Navbar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        viewMode={viewMode}
        setViewMode={setViewMode}
        folders={folders}
        selectedFolder={selectedFolder}
        setSelectedFolder={setSelectedFolder}
        onCreateFolder={handleCreateFolder}
        onCreateNote={handleCreateNote}
      />
      <Page 
        notes={notes}
        viewMode={viewMode}
        searchQuery={searchQuery}
        selectedFolder={selectedFolder}
        folders={folders}
        onCreateNote={createNoteTrigger}
        onUpdateNote={updateNote}
        onDeleteNote={deleteNote}
        onAddNote={addNote}
      />
    </div>
  );
}

export default App;

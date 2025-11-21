import React, { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Page from './components/page';
import CreateNoteModal from './components/CreateNoteModal';
import CreateFolderModal from './components/CreateFolderModal';
import EditFolderModal from './components/EditFolderModal';
import { notesService } from './services/notesService';
import { getFolderTheme, generateRandomTheme } from './utils/themes';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [folders, setFolders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showCreateFolderModal, setShowCreateFolderModal] = useState(false);
  const [editingFolder, setEditingFolder] = useState(null);

  // Load initial data from Supabase
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [notesData, foldersData] = await Promise.all([
          notesService.getAllNotes(),
          notesService.getAllFolders(),
        ]);
        setNotes(notesData);
        setFolders(foldersData);
      } catch (err) {
        setError('Failed to load data');
        console.error('Error loading data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadInitialData();
  }, []);

  // Apply CSS custom properties for themes
  useEffect(() => {
    folders.forEach(folder => {
      const theme = getFolderTheme(folder);
      const root = document.documentElement;
      Object.entries(theme).forEach(([key, value]) => {
        root.style.setProperty(`--${folder.name.toLowerCase().replace(/\s+/g, '-')}-${key}`, value);
      });
    });
  }, [folders]);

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

  const handleCreateFolder = async (folderName) => {
    try {
      const theme = generateRandomTheme(folderName);
      const newFolder = await notesService.createFolder({ name: folderName, theme });
      setFolders(prev => [...prev, newFolder].sort((a, b) => a.name.localeCompare(b.name)));
    } catch (err) {
      setError('Failed to create folder');
      console.error('Error creating folder:', err);
    }
    setShowCreateFolderModal(false);
  };

  const handleUpdateFolder = async (id, folderData) => {
    try {
      const updatedFolder = await notesService.updateFolder(id, folderData);
      setFolders(prev => prev.map(f => f.id === id ? updatedFolder : f));
      // If folder name changed, update notes as well
      const oldFolder = folders.find(f => f.id === id);
      if (oldFolder.name !== updatedFolder.name) {
        await notesService.updateNote(null, { folder: updatedFolder.name }, { folder: oldFolder.name });
        loadNotes(); // Reload notes to reflect the change
      }
    } catch (err) {
      setError('Failed to update folder');
      console.error('Error updating folder:', err);
    }
    setEditingFolder(null);
  };

  const handleDeleteFolder = async (id, folderName) => {
    try {
      await notesService.deleteFolder(id, folderName);
      setFolders(prev => prev.filter(f => f.id !== id));
      // Reload notes to move them to 'General'
      loadNotes();
    } catch (err) {
      setError('Failed to delete folder');
      console.error('Error deleting folder:', err);
    }
    setEditingFolder(null);
  };

  const openCreateFolderModal = () => {
    setShowCreateFolderModal(true);
  };

  const handleCreateNote = () => {
    setShowCreateModal(true);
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
        onCreateFolder={openCreateFolderModal}
        onCreateNote={handleCreateNote}
        onEditFolder={setEditingFolder}
      />
      <Page 
        notes={notes}
        viewMode={viewMode}
        searchQuery={searchQuery}
        selectedFolder={selectedFolder}
        folders={folders}
        onUpdateNote={updateNote}
        onDeleteNote={deleteNote}
      />
      <CreateNoteModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSave={addNote}
        folders={folders}
      />
      <CreateFolderModal
        isOpen={showCreateFolderModal}
        onClose={() => setShowCreateFolderModal(false)}
        onSave={handleCreateFolder}
      />
      <EditFolderModal
        isOpen={!!editingFolder}
        onClose={() => setEditingFolder(null)}
        onSave={handleUpdateFolder}
        onDelete={handleDeleteFolder}
        folder={editingFolder}
      />
    </div>
  );
}

export default App;

import React, { useState, useEffect } from 'react';
import Navbar from './components/navbar';
import Page from './components/page';
import './App.css';
import { folderThemes, generateThemeForFolder } from './utils/themes';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [folders, setFolders] = useState([]);
  const [createNoteTrigger, setCreateNoteTrigger] = useState(0);

  // Initialize folders from existing notes (this would normally come from your data source)
  useEffect(() => {
    // Extract unique folders from sample data
    const sampleFolders = ['Getting Started', 'Examples', 'Work'];
    setFolders(sampleFolders);
  }, []);

  const handleCreateFolder = (folderName) => {
    if (!folders.includes(folderName)) {
      // Add the folder to the list
      setFolders(prev => [...prev, folderName].sort());
      
      // Generate a theme for the new folder if it doesn't exist
      if (!folderThemes[folderName]) {
        folderThemes[folderName] = generateThemeForFolder(folderName);
      }
    }
  };

  const handleCreateNote = () => {
    setCreateNoteTrigger(prev => prev + 1);
  };

  return (
    <div className="App">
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
        viewMode={viewMode}
        searchQuery={searchQuery}
        selectedFolder={selectedFolder}
        folders={folders}
        onCreateNote={createNoteTrigger}
      />
    </div>
  );
}

export default App;

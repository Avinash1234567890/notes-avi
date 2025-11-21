import React, { useState } from 'react';
import Navbar from './components/navbar';
import Page from './components/page';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('card'); // 'card' or 'list'

  return (
    <div className="App">
      <Navbar 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />
      <Page 
        viewMode={viewMode}
        searchQuery={searchQuery}
      />
    </div>
  );
}

export default App;

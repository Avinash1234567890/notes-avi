import React from 'react';
import '../styles/navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">My Notes</h1>
        <div className="navbar-actions">
          <button className="add-note-btn">+ New Note</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
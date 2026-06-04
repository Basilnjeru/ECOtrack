// src/components/Navbar.jsx
import React from 'react';

/**
 * Navigation Bar Component
 * Provides navigation buttons to switch between pages
 */
function Navbar({ currentPage, setCurrentPage }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: 'fas fa-home' },
    { id: 'products', label: 'Products', icon: 'fas fa-leaf' },
    { id: 'tips', label: 'Recycling Tips', icon: 'fas fa-recycle' },
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-chart-line' },
    { id: 'about', label: 'SDG 12', icon: 'fas fa-globe' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo" onClick={() => setCurrentPage('home')}>
          <i className="fas fa-seedling"></i>
          <h1>ECOtrack</h1>
        </div>
        <div className="nav-links">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-btn ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.id)}
            >
              <i className={item.icon} style={{ marginRight: '0.5rem' }}></i>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

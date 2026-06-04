// src/App.js
import React, { useState } from 'react';
import './Styles/App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SustainableProducts from './pages/SustainableProducts';
import RecyclingTips from './pages/RecyclingTips';
import ProgressDashboard from './pages/ProgressDashboard';
import AboutSDG12 from './pages/AboutSDG12';

/**
 * Main App Component
 * Manages page routing/state and renders the current page
 */
function App() {
  // State to track which page is currently active
  const [currentPage, setCurrentPage] = useState('home');

  // Function to render the appropriate page based on currentPage state
  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'products':
        return <SustainableProducts />;
      case 'tips':
        return <RecyclingTips />;
      case 'dashboard':
        return <ProgressDashboard />;
      case 'about':
        return <AboutSDG12 />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
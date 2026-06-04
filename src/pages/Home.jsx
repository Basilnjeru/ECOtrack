// src/pages/Home.jsx
import React from 'react';
import heroSVG from '../assets/home-data-graphic.svg?raw';

/**
 * Home Page Component
 * Hero section introducing SDG 12 and call-to-action
 */
function Home({ setCurrentPage }) {
  return (
    <div>
      <div className="hero">
        <div>
          <h1>
            <i className="fas fa-recycle" style={{ marginRight: '0.8rem' }}></i>
            Responsible Consumption & Production
          </h1>
          <p className="hero-subtitle">
            SDG 12 aims to ensure sustainable consumption and production patterns,
            reducing our ecological footprint and promoting a circular economy.
          </p>
          <button className="btn-primary" onClick={() => setCurrentPage('products')}>
            Explore Sustainable Products <i className="fas fa-arrow-right"></i>
          </button>
        </div>
        <div className="hero-image-wrapper">
          <div
            className="hero-image"
            aria-hidden="false"
            dangerouslySetInnerHTML={{ __html: heroSVG }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        <div style={{ padding: '1.5rem', background: '#f5f5f5', borderRadius: '20px' }}>
          <i className="fas fa-chart-line" style={{ fontSize: '2rem', color: '#2e7d32' }}></i>
          <h3 style={{ margin: '0.8rem 0' }}>Why It Matters</h3>
          <p>Global consumption of natural resources has increased dramatically. Sustainable choices today ensure a livable planet for future generations.</p>
        </div>
        <div style={{ padding: '1.5rem', background: '#f5f5f5', borderRadius: '20px' }}>
          <i className="fas fa-hand-holding-heart" style={{ fontSize: '2rem', color: '#2e7d32' }}></i>
          <h3 style={{ margin: '0.8rem 0' }}>Your Impact</h3>
          <p>Every sustainable purchase reduces waste, lowers carbon emissions, and supports ethical production practices worldwide.</p>
        </div>
        <div style={{ padding: '1.5rem', background: '#f5f5f5', borderRadius: '20px' }}>
          <i className="fas fa-seedling" style={{ fontSize: '2rem', color: '#2e7d32' }}></i>
          <h3 style={{ margin: '0.8rem 0' }}>ECOtrack Mission</h3>
          <p>Empowering consumers with information to make responsible purchasing decisions that align with SDG 12 goals.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;

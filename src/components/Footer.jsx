// src/components/Footer.jsx
import React from 'react';

/**
 * Footer Component
 * Displays copyright and brief info about SDG 12 initiative
 */
function Footer() {
  return (
    <footer className="footer">
      <p>
        <i className="fas fa-seedling" style={{ marginRight: '0.5rem' }}></i>
        ECOtrack — Promoting Responsible Consumption & Production (SDG 12)
      </p>
      <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
        © 2026 Ecotrack | Empowering Sustainable Choices
      </p>
    </footer>
  );
}

export default Footer;

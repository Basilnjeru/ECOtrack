// src/pages/AboutSDG12.jsx
import React from 'react';
import diagramImage from '../assets/sustainability-diagram.svg';

/**
 * About SDG 12 Page
 * Provides overview of Sustainable Development Goal 12
 */
function AboutSDG12() {
  return (
    <div>
      <div className="hero" style={{ background: '#c8e6c9' }}>
        <h1>
          <i className="fas fa-globe-americas"></i> Sustainable Development Goal 12
        </h1>
        <p className="hero-subtitle">
          "Ensure sustainable consumption and production patterns" — United Nations 2030 Agenda
        </p>
      </div>

      <div className="about-diagram">
        <img src={diagramImage} alt="Sustainable consumption diagram" />
      </div>

      <div className="about-section">
        <h2><i className="fas fa-question-circle"></i> What is SDG 12?</h2>
        <p>
          SDG 12 calls for fundamental changes in the way societies produce and consume goods and services.
          It aims to do more and better with less, decoupling economic growth from environmental degradation,
          increasing resource efficiency, and promoting sustainable lifestyles.
        </p>
      </div>

      <div className="about-section">
        <h2><i className="fas fa-exclamation-triangle"></i> Why Responsible Consumption Matters</h2>
        <p>
          Each year, an estimated one-third of all food produced — equivalent to 1.3 billion tonnes worth
          around $1 trillion — ends up rotting in consumer bins or spoiling due to poor transportation.
          Electronic waste has become the fastest-growing waste stream globally, reaching 53.6 million tonnes
          in 2019. Our current "take-make-dispose" model is pushing planetary boundaries.
        </p>
      </div>

      <div className="about-section">
        <h2><i className="fas fa-tree"></i> Expected Environmental Benefits</h2>
        <ul className="benefits-list">
          <li><i className="fas fa-check-circle"></i> Reduce global material footprint by 30% by 2030</li>
          <li><i className="fas fa-check-circle"></i> Halve per capita global food waste at retail and consumer levels</li>
          <li><i className="fas fa-check-circle"></i> Achieve environmentally sound management of chemicals and waste</li>
          <li><i className="fas fa-check-circle"></i> Substantially reduce waste generation through prevention, reduction, recycling, and reuse</li>
          <li><i className="fas fa-check-circle"></i> Encourage companies to adopt sustainable practices and reporting</li>
        </ul>
      </div>

      <div style={{ background: '#1b5e20', color: 'white', borderRadius: '24px', padding: '2rem', textAlign: 'center' }}>
        <i className="fas fa-hands-helping" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}></i>
        <h3>How ECOtrack Supports SDG 12</h3>
        <p style={{ marginTop: '0.8rem' }}>
          ECOtrack educates consumers, promotes eco-friendly products, and provides practical tips
          for waste reduction — empowering individuals to become part of the sustainable consumption solution.
        </p>
      </div>
    </div>
  );
}

export default AboutSDG12;

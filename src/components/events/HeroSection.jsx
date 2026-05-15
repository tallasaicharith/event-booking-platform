import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Discover Events That Matter</h1>
          <p className="hero-subtitle text-muted">
            Book tickets for the best tech conferences, music festivals, and workshops happening around you.
          </p>
          <div className="hero-actions">
            <Link to="/events" className="btn btn-primary">
              Explore Events
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ fullPage = false }) => {
  return (
    <div className={`spinner-container ${fullPage ? 'full-page' : ''}`}>
      <div className="spinner"></div>
      <p className="text-sm text-muted mt-2">Loading...</p>
    </div>
  );
};

export default LoadingSpinner;

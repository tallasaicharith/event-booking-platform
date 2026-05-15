import React from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';

const NotFound = () => {
  return (
    <div className="container page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '6rem', color: 'var(--color-accent)', lineHeight: 1, marginBottom: '1rem' }}>404</h1>
        <h2 className="text-2xl" style={{ marginBottom: '1rem' }}>Page Not Found</h2>
        <p className="text-muted" style={{ marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/" className="btn btn-primary">
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

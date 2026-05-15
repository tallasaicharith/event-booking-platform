import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <h3>EventHub</h3>
          <p className="text-sm text-muted">Your premier platform for discovering and booking events.</p>
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>Platform</h4>
            <ul>
              <li><a href="#">Browse Events</a></li>
              <li><a href="#">Organizers</a></li>
              <li><a href="#">Pricing</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p className="text-xs text-muted">&copy; {new Date().getFullYear()} EventHub. All rights reserved. Academic Project.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

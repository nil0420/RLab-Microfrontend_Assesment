import React from 'react';
import '../index.css'; 
const Footer: React.FC = () => {
 

  return (
    <footer className="footer-container">
      <div className="footer-content-wrapper">
        
        <div className="footer-top-section">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} Host App. All rights reserved.
          </p>
          <p className="footer-subtext">
            Designed with care for a seamless experience.
          </p>
        </div>

        <div className="footer-middle-section">

          <div className="footer-section">
            <h3 className="footer-section-title">Stay Connected</h3>
            <p className="footer-subtext">
              Subscribe to our newsletter for updates.
            </p>
            <div className="newsletter-input-container">
             
              <span className="newsletter-placeholder">Enter your email</span>
            </div>
            <button className="subscribe-button" onClick={() => console.log('Subscribe Pressed!')}>
              <span className="subscribe-button-text">Subscribe</span>
            </button>
          </div>
        </div>

        <div className="footer-social-icons-container">
          <a href="https://twitter.com" className="social-icon" target="_blank" rel="noopener noreferrer">
            <span className="social-icon-text">🐦</span>
          </a>
          <a href="https://linkedin.com" className="social-icon" target="_blank" rel="noopener noreferrer">
            <span className="social-icon-text">🔗</span>
          </a>
          <a href="https://github.com" className="social-icon" target="_blank" rel="noopener noreferrer">
            <span className="social-icon-text">🐙</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
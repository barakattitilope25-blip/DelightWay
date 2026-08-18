import React, { useState, useEffect } from 'react';
import './QuotePopup.css';

const QuotePopup = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after user scrolls past the hero (~700px)
      if (window.scrollY > 700 && !dismissed) {
        setVisible(true);
      } else if (window.scrollY <= 700) {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div className={`qp-wrap ${visible ? 'qp-visible' : ''}`}>
      <button
        className="qp-close"
        onClick={() => setDismissed(true)}
        aria-label="Close"
      >
        ✕
      </button>

      <div className="qp-left">
        <div className="qp-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F9C62C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <line x1="6" y1="8" x2="14" y2="8"/>
            <line x1="6" y1="11" x2="11" y2="11"/>
            <polyline points="16 18 18 20 22 16"/>
          </svg>
        </div>
        <p className="qp-label">
          Need Electrical Help?<br />We Respond Fast
        </p>
      </div>

      <div className="qp-right">
        <a href="tel:09032284400" className="qp-phone-btn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1.22h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
          0903 228 4400
        </a>
        <p className="qp-note">*Certified electricians, quick response.</p>
      </div>
    </div>
  );
};

export default QuotePopup;

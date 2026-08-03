import React, { useState, useEffect } from 'react';
import './CookieBanner.css';

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('dw-cookie-consent');
    if (!consent) {
      // Small delay so it doesn't flash immediately on load
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('dw-cookie-consent', 'accepted');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('dw-cookie-consent', 'declined');
    setVisible(false);
  };

  const handlePreferences = () => {
    // For now just accept — can be extended with a modal later
    handleAccept();
  };

  if (!visible) return null;

  return (
    <div className={`ck-banner ${visible ? 'ck-visible' : ''}`}>
      <p className="ck-text">
        We use cookies to improve your experience on our site. By clicking "Accept," you agree to our cookie use.
      </p>
      <div className="ck-actions">
        <button className="ck-btn ck-prefs" onClick={handlePreferences}>
          Preferences
        </button>
        <button className="ck-btn ck-decline" onClick={handleDecline}>
          Decline
        </button>
        <button className="ck-btn ck-accept" onClick={handleAccept}>
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;

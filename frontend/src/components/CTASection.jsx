import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CTASection.css';
import ctaBg from '../assets/img/Group 1.png';

const CTASection = () => {
  const navigate = useNavigate();

  const handleQuoteRequest = () => {
    navigate('/contacts');
  };

  const handleBookConsultation = () => {
    navigate('/contacts');
  };

  return (
    <section className="cta-section" style={{ backgroundImage: `url("${ctaBg}")` }}>
      <div className="cta-overlay">
        <div className="page-container">
          <div className="cta-content">
            <h2>Ready to <em className="script-text">brighten</em> your space with De-lightway Electrical?</h2>
            <div className="cta-btns">
              <button className="cta-btn" onClick={handleQuoteRequest}>Request a Quote</button>
              <button className="cta-btn" onClick={handleBookConsultation}>Book Consultation</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

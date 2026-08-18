import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

// Import carousel images
import imgA from '../assets/img/A.jpg';
import imgB from '../assets/img/B.jpg';
import imgG from '../assets/img/G.jpg';
import imgH from '../assets/img/H.jpg';
import imgJ from '../assets/img/J.jpg';
import imgK from '../assets/img/K.jpg';
import imgL from '../assets/img/L.jpg';

const images = [imgA, imgB, imgG, imgH, imgJ, imgK, imgL];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  const handleQuoteRequest = () => {
    navigate('/contacts');
  };

  const handleBookConsultation = () => {
    navigate('/contacts');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3500); // Change image every 3.5 seconds

    return () => clearInterval(interval);
  }, [currentIndex]); // Resets timer on manual click

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <section className="hero">
      {images.map((img, index) => (
        <div
          key={index}
          className={`hero-bg ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url("${img}")` }}
        />
      ))}
      {/* Dark top overlay — creates contrast for the transparent navbar */}
      <div className="hero-top-shadow" />
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Powering Innovation.<br />Brightening Spaces.</h1>
          <p>Modern lighting & power solutions for homes,<br />offices, and industry.</p>
          <div className="hero-btns">
            <button className="hero-btn" onClick={handleQuoteRequest}>Request a Quote</button>
            <button className="hero-btn secondary" onClick={handleBookConsultation}>Book Consultation</button>
          </div>
        </div>
      </div>
      <button className="carousel-control next" onClick={nextSlide} aria-label="Next image">&#10095;</button>
    </section>
  );
};

export default Hero;

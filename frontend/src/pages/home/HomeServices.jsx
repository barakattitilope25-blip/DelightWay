import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomeServices.css';
import residentialImg from '../../assets/img/L.jpg';
import commercialImg from '../../assets/img/G.jpg';
import industrialImg from '../../assets/img/E.jpg';
import solarImg from '../../assets/img/B.jpg';
import smartImg from '../../assets/img/C.jpg';
import maintenanceImg from '../../assets/img/D.jpg';

const servicesData = [
  {
    id: 'residential',
    title: 'Residential Power Solutions',
    description: 'Expert electrical solutions for your home. From complete wiring to modern ambient lighting and energy-efficient installations.',
    features: [
      'Wiring & Modern Rewiring',
      'Architectural & Outdoor Lighting',
      'Smart Home Switches & Outlets',
      'Circuit Panel & Safety Upgrades'
    ],
    image: residentialImg
  },
  {
    id: 'commercial',
    title: 'Commercial Power Solutions',
    description: 'Reliable electrical infrastructure for offices, retail hubs, and commercial centers engineered for peak efficiency and 99.9% uptime.',
    features: [
      'Office & Building Power Wiring',
      'High-Capacity Distribution Systems',
      'Commercial LED Lighting Upgrades',
      'Backup Power & Generator Sync'
    ],
    image: commercialImg
  },
  {
    id: 'industrial',
    title: 'Industrial Power Solutions',
    description: 'Specialized high-voltage electrical support for manufacturing plants, warehouses, and industrial complexes with 24/7 compliance.',
    features: [
      'Heavy Machinery Power Integration',
      'Control Panels & PLC Wiring',
      'Industrial Safety & Emergency Systems',
      'Preventative Maintenance & Testing'
    ],
    image: industrialImg
  },
  {
    id: 'solar',
    title: 'Solar Energy Systems',
    description: 'Reduce energy costs and gain greater energy independence with professionally installed solar systems. We design reliable renewable energy solutions for homes, businesses, and commercial properties.',
    features: [
      'Solar Panel Design & Installation',
      'Hybrid & Off-Grid Solar Systems',
      'Solar Battery Storage Solutions',
      'System Monitoring & Maintenance'
    ],
    image: solarImg
  },
  {
    id: 'smart',
    title: 'Smart Energy Solutions',
    description: 'Bring intelligence into every space with modern automation technologies that improve convenience, efficiency, and energy management for homes and commercial properties.',
    features: [
      'Smart Lighting Control',
      'Motion Sensors & Automation',
      'Energy Monitoring Systems',
      'Smart Switches & Scheduling'
    ],
    image: smartImg
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Technical Support',
    description: 'Our commitment doesn\'t end after installation. We provide ongoing maintenance, inspections, diagnostics, and technical support to keep every electrical and solar system operating at peak performance.',
    features: [
      'Preventive Maintenance',
      'Electrical Fault Diagnosis',
      'System Testing & Safety Inspection',
      'Emergency Repair Services'
    ],
    image: maintenanceImg
  }
];

const HomeServices = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % servicesData.length);
    }, 5000); // 5 seconds per slide

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    
    // Resume auto-play after user interaction
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % servicesData.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + servicesData.length) % servicesData.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section className="services-carousel-section">
      <div className="page-container">

        {/* Intro Header */}
        <div className="services-header">
          <span className="services-eyebrow">OUR EXPERTISE</span>
          <h2>Our Core <em className="script-text">Electrical</em> Services</h2>
          <p>
            De-lightway Electrical delivers end-to-end power and lighting solutions.
            Explore each of our specialized service divisions.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="services-carousel">
          <div className="carousel-wrapper">
            {/* Navigation Arrows */}
            <button 
              className="carousel-nav carousel-prev" 
              onClick={prevSlide}
              aria-label="Previous service"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button 
              className="carousel-nav carousel-next" 
              onClick={nextSlide}
              aria-label="Next service"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Slides Track */}
            <div 
              className="carousel-track"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
                transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)'
              }}
            >
              {servicesData.map((service, index) => (
                <div key={service.id} className="carousel-slide">
                  <div className="service-card-inner">
                    <div className="card-content">
                      <div className="card-text">
                        <h3>{service.title}</h3>
                        <p className="card-desc">{service.description}</p>

                        <div className="card-features">
                          <h4>Key Solutions:</h4>
                          <ul>
                            {service.features.map((feat, i) => (
                              <li key={i}>
                                <span className="feature-icon">⚡</span>
                                {feat}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="card-actions">
                          <Link to="/contacts" className="card-btn-primary">
                            Request Service →
                          </Link>
                          <Link to="/services" className="card-btn-secondary">
                            Learn More
                          </Link>
                        </div>
                      </div>

                      <div className="card-image-wrap">
                        <img src={service.image} alt={service.title} />
                        <div className="card-image-overlay" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="carousel-dots">
            {servicesData.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HomeServices;

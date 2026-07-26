import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Services.css';
import residentialImg from '../assets/img/L.jpg';
import commercialImg from '../assets/img/G.jpg';
import industrialImg from '../assets/img/E.jpg';

const servicesData = [
  {
    id: 'residential',
    category: 'RESIDENTIAL SOLUTIONS',
    title: 'Residential Electrical',
    description: 'Expert electrical solutions for your home. From complete wiring to modern ambient lighting and energy-efficient installations.',
    features: [
      'Wiring & Modern Rewiring',
      'Architectural & Outdoor Lighting',
      'Smart Home Switches & Outlets',
      'Circuit Panel & Safety Upgrades'
    ],
    image: residentialImg,
    stickyClass: 'sticky-card-1'
  },
  {
    id: 'commercial',
    category: 'COMMERCIAL SOLUTIONS',
    title: 'Commercial Electrical',
    description: 'Reliable electrical infrastructure for offices, retail hubs, and commercial centers engineered for peak efficiency and 99.9% uptime.',
    features: [
      'Office & Building Power Wiring',
      'High-Capacity Distribution Systems',
      'Commercial LED Lighting Upgrades',
      'Backup Power & Generator Sync'
    ],
    image: commercialImg,
    stickyClass: 'sticky-card-2'
  },
  {
    id: 'industrial',
    category: 'INDUSTRIAL SOLUTIONS',
    title: 'Industrial Electrical',
    description: 'Specialized high-voltage electrical support for manufacturing plants, warehouses, and industrial complexes with 24/7 compliance.',
    features: [
      'Heavy Machinery Power Integration',
      'Control Panels & PLC Wiring',
      'Industrial Safety & Emergency Systems',
      'Preventative Maintenance & Testing'
    ],
    image: industrialImg,
    stickyClass: 'sticky-card-3'
  }
];

const Services = () => {
  const [scrollProgress, setScrollProgress] = useState([1, 0, 0]);
  const [headerOpacity, setHeaderOpacity] = useState(1);

  const headerRef = useRef(null);
  const cardRef0 = useRef(null);
  const cardRef1 = useRef(null);
  const cardRef2 = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      // Calculate Services Header fade-out when scrolled past
      if (headerRef.current) {
        const rect = headerRef.current.getBoundingClientRect();
        if (rect.bottom < 180) {
          const progress = Math.max(0, Math.min(1, rect.bottom / 180));
          setHeaderOpacity(progress);
        } else {
          setHeaderOpacity(1);
        }
      }

      // Card 0 (Residential) is base pinned card
      let progress0 = 1;
      if (cardRef0.current) {
        const rect0 = cardRef0.current.getBoundingClientRect();
        const targetTop0 = 85;
        const dist0 = rect0.top - targetTop0;
        const slideRange = windowHeight * 0.35;
        progress0 = Math.max(0, Math.min(1, 1 - (dist0 / slideRange)));
      }

      // Card 1 (Commercial) sliding progress over Residential
      let progress1 = 0;
      if (cardRef1.current) {
        const rect1 = cardRef1.current.getBoundingClientRect();
        const targetTop1 = 105;
        const slideRange = windowHeight * 0.35;
        const dist1 = rect1.top - targetTop1;
        progress1 = Math.max(0, Math.min(1, 1 - (dist1 / slideRange)));
      }

      // Card 2 (Industrial) sliding progress over Commercial
      let progress2 = 0;
      if (cardRef2.current) {
        const rect2 = cardRef2.current.getBoundingClientRect();
        const targetTop2 = 125;
        const slideRange = windowHeight * 0.35;
        const dist2 = rect2.top - targetTop2;
        progress2 = Math.max(0, Math.min(1, 1 - (dist2 / slideRange)));
      }

      setScrollProgress([progress0, progress1, progress2]);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getRef = (index) => {
    if (index === 0) return cardRef0;
    if (index === 1) return cardRef1;
    return cardRef2;
  };

  return (
    <section className="services-overlapping-section">
      <div className="page-container">
        
        {/* Intro Header */}
        <div
          ref={headerRef}
          className="services-header"
          style={{
            opacity: headerOpacity,
            transform: `translateY(${(1 - headerOpacity) * -25}px)`,
            filter: `blur(${(1 - headerOpacity) * 5}px)`,
            transition: 'opacity 0.25s ease, transform 0.25s ease, filter 0.25s ease',
            pointerEvents: headerOpacity < 0.2 ? 'none' : 'auto'
          }}
        >
          <span className="services-eyebrow">OUR EXPERTISE</span>
          <h2>Our Core Electrical Services</h2>
          <p>
            De-lightway Electrical delivers end-to-end power and lighting solutions. 
            Scroll down to explore each of our specialized service divisions.
          </p>
        </div>

        {/* Overlapping Sticky Containers with Progressive Scale Growth */}
        <div className="services-cards-stack-container">
          {servicesData.map((service, index) => {
            const progress = scrollProgress[index] ?? 1;
            const nextProgress = scrollProgress[index + 1] ?? 0;

            // Progressive Scale: grows smoothly from scale(0.88) to scale(1.0) as you scroll on each card
            const growthScale = 0.88 + (progress * 0.12);
            // Slightly scales down when the next card overlaps top
            const finalScale = index < 2 ? growthScale - (nextProgress * 0.05) : growthScale;

            const translateY = index === 0 ? 0 : (1 - progress) * 75;
            const opacity = index === 0 ? Math.max(0.5, progress) : Math.max(0.15, progress);
            const brightness = index < 2 ? 1 - (nextProgress * 0.35) : 1;

            return (
              <div
                key={service.id}
                ref={getRef(index)}
                className={`service-card-wrapper ${service.stickyClass}`}
                style={{
                  transform: `translateY(${translateY}px) scale(${finalScale})`,
                  opacity: opacity,
                  filter: `brightness(${brightness})`,
                  willChange: 'transform, opacity, filter'
                }}
              >
                <div className="service-card-inner">
                  <div className="card-content">
                    <div className="card-text">
                      <span className="card-badge">{service.category}</span>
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
                        <Link to="/book-consultation" className="card-btn-primary">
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
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;




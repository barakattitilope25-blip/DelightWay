import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import './About.css';
import Footer from '../../components/Footer';

import video1  from '../../assets/img/video 1.mp4';
import video2  from '../../assets/img/video 2.mp4';
import whoImg  from '../../assets/img/N.jpg';
import imgO    from '../../assets/img/O.jpg';
import imgH    from '../../assets/img/H.jpg';
import imgF    from '../../assets/img/F.jpg';
import ctaLogo from '../../assets/img/fulllogo 1.png';

import p1 from '../../assets/img/Airline.png';
import p2 from '../../assets/img/Ariel.png';
import p3 from '../../assets/img/CARVIX.png';
import p4 from '../../assets/img/Super system.png';

/* ── Scroll-reveal hook ── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── Animated counter ── */
function Counter({ target }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useReveal();
  const num = parseInt(target);
  const suffix = target.replace(/[0-9]/g, '');
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(num / 40);
    const timer = setInterval(() => {
      start += step;
      if (start >= num) { setCount(num); clearInterval(timer); }
      else setCount(start);
    }, 35);
    return () => clearInterval(timer);
  }, [visible, num]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const mvCards = [
  {
    step: '01',
    title: 'Built Around Reliability',
    text: 'Every installation is engineered with precision, quality materials, and uncompromising safety standards — designed to deliver consistent performance for years to come.',
    image: imgO,
  },
  {
    step: '02',
    title: 'Designed for Modern Living',
    text: 'From smart electrical systems to energy-efficient solar solutions, we create installations that enhance comfort, reduce energy costs, and prepare you for a sustainable future.',
    image: imgH,
  },
  {
    step: '03',
    title: 'Powered by Expertise',
    text: 'Our certified electricians and solar specialists combine deep technical knowledge with practical craftsmanship to deliver results you can trust from start to finish.',
    image: imgF,
  },
];

function MVCards() {
  const [active, setActive] = useState(0);
  const total = mvCards.length;
  const timerRef = useRef(null);

  const goTo = useCallback((index) => {
    setActive(index);
  }, []);

  const resetTimer = useCallback(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % total);
    }, 4000);
  }, [total]);

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [resetTimer]);

  return (
    <div className="ap-mv-cards-wrap">
      {/* Stack of cards */}
      <div className="ap-mv-stack">
        {mvCards.map((card, i) => {
          const isActive = i === active;
          const isPrev   = i < active;
          return (
            <div
              key={i}
              className={`ap-mv-card-item ${isActive ? 'is-active' : ''} ${isPrev ? 'is-prev' : ''}`}
              style={{ zIndex: isActive ? 10 : total - i }}
            >
              {/* Left — image */}
              <div className="ap-mv-card-img">
                <img src={card.image} alt={card.title} />
              </div>

              {/* Right — content */}
              <div className="ap-mv-card-content">
                <h3 className="ap-mv-card-title">{card.title}</h3>
                <p className="ap-mv-card-text">{card.text}</p>
                <a href="/book-consultation" className="ap-mv-card-btn">Request a Quote</a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Progress dots */}
      <div className="ap-mv-progress">
        {mvCards.map((_, i) => (
          <button
            key={i}
            className={`ap-mv-progress-dot ${i === active ? 'active' : ''}`}
            onClick={() => { goTo(i); resetTimer(); }}
            aria-label={`Go to card ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

const stats = [
  { icon: '👥', value: '150+', label: 'Projects Completed'  },
  { icon: '😊', value: '120+', label: 'Satisfied Clients'   },
  { icon: '🏆', value: '10+',  label: 'Years of Experience' },
  { icon: '📍', value: '5+',   label: 'Cities Served'       },
];

const partners = [
  { img: p1, name: 'NIS'       },
  { img: p2, name: 'SON'       },
  { img: p3, name: 'ISO'       },
  { img: p4, name: 'Schneider' },
];

export default function About() {
  const [whoRef,      whoVisible]      = useReveal();
  const [mvRef,       mvVisible]       = useReveal();
  const [partnersRef, partnersVisible] = useReveal();

  const videos = [video1, video2];
  const [currentVideo, setCurrentVideo] = useState(0);
  const videoRef = useRef(null);

  const handleVideoEnd = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
  };

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play();
    }
  }, [currentVideo]);

  return (
    <div className="ap">

      {/* ═══ 1. HERO ═══ */}
      <section className="ap-hero">
        <video
          ref={videoRef}
          className="ap-hero-video"
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
        >
          <source src={videos[currentVideo]} type="video/mp4" />
        </video>
        <div className="ap-hero-overlay" />
        <div className="ap-hero-content">
          <div className="ap-hero-glass ap-fade-up">
            <h1>About Us</h1>
            <p className="ap-hero-tagline">Powering Innovation. Brightening lives.</p>
            <p className="ap-hero-desc">
              De-lightway Electrical is a leading provider of modern lighting and electrical
              solutions for homes, businesses, and industries across Africa.
            </p>
          </div>
        </div>

        {/* Video dot indicators + skip button */}
        <div className="ap-hero-controls">
          <div className="ap-video-dots">
            {videos.map((_, i) => (
              <button
                key={i}
                className={`ap-dot ${i === currentVideo ? 'active' : ''}`}
                onClick={() => setCurrentVideo(i)}
                aria-label={`Play video ${i + 1}`}
              />
            ))}
          </div>
          <button
            className="ap-skip-btn"
            onClick={() => setCurrentVideo((prev) => (prev + 1) % videos.length)}
            aria-label="Skip to next video"
          >
            Next ›
          </button>
        </div>

        {/* Scroll down arrow */}
        <a className="ap-scroll-down" href="#ap-who-section" aria-label="Scroll down">
          <span className="ap-scroll-arrow" />
        </a>
      </section>

      {/* ═══ 2. WHO WE ARE ═══ */}
      <section className="ap-section ap-who" id="ap-who-section">
        <div
          ref={whoRef}
          className={`page-container ap-who-inner ap-reveal ${whoVisible ? 'ap-revealed' : ''}`}
        >
          <div className="ap-who-text ap-slide-left">
            <span className="ap-eyebrow">WHO WE ARE</span>
            <h2>Delivering Excellence<br />Through Expertise</h2>
            <p>
              We are a team of certified professionals passionate about delivering safe, reliable,
              and innovative electrical solutions. From design and installation to maintenance and
              support, we ensure quality in every project we undertake.
            </p>
            <Link to="/book-consultation" className="ap-outline-btn">Learn More About Us</Link>
          </div>
          <div className="ap-who-img ap-slide-right">
            <img src={whoImg} alt="Electrician working on panel" />
          </div>
        </div>
      </section>

      {/* ═══ 3. WHAT WE STAND FOR ═══ */}
      <section className="ap-section ap-mv-section">
        <div className="page-container">
          <div className="ap-mv-header">
            <span className="ap-mv-eyebrow">✦ Our Electrical &amp; Solar Solutions</span>
            <h2 className="ap-mv-heading">
              Powering Spaces.<br />
              <em>Building Trust.</em>
            </h2>
            <p className="ap-mv-subtext">
              Every project we undertake is driven by quality workmanship, innovative thinking,
              and a commitment to delivering safe, reliable electrical and solar solutions that
              stand the test of time.
            </p>
          </div>
          <MVCards />
        </div>
      </section>

      {/* ═══ 5. CERTIFICATIONS & PARTNERS ═══ */}
      <section className="ap-section ap-partners-section">
        <div
          ref={partnersRef}
          className={`page-container ap-reveal ${partnersVisible ? 'ap-revealed' : ''}`}
        >
          <span className="ap-eyebrow center">CERTIFICATIONS &amp; PARTNERS</span>
          <h2 className="ap-center-heading">Trusted. Certified. Reliable.</h2>
          <div className="ap-partners-row">
            {partners.map((p, i) => (
              <div key={i} className="ap-partner-tile">
                <img src={p.img} alt={p.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. CTA BANNER ═══ */}
      <section className="ap-cta-banner">
        <div className="ap-cta-inner">
          <div className="ap-cta-left">
            <img src={ctaLogo} alt="De-lightway" className="ap-cta-logo" />
            <div className="ap-cta-copy">
              <h3>Let's build something amazing together.</h3>
              <p>Partner with us for innovative electrical solutions.</p>
            </div>
          </div>
          <Link to="/book-consultation" className="ap-cta-btn">Book Consultation</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

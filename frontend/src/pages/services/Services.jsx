import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Services.css';
import Footer from '../../components/Footer';

// Hero slideshow images
import heroImg1 from '../../assets/img/T4.jpg';
import heroImg2 from '../../assets/img/B9.jpg';
import heroImg3 from '../../assets/img/S.jpg';
import heroImg4 from '../../assets/img/B6.jpg';
import heroImg5 from '../../assets/img/B10.jpg';
import heroImg6 from '../../assets/img/B7.jpg';

// Service card images
import residentialImg from '../../assets/img/L.jpg';
import commercialImg from '../../assets/img/G.jpg';
import industrialImg from '../../assets/img/E.jpg';
import solarImg from '../../assets/img/B.jpg';
import smartImg from '../../assets/img/C.jpg';
import maintenanceImg from '../../assets/img/D.jpg';

// Why choose us - Updated to a more professional image
import whyImg from '../../assets/img/F.jpg';

const processSteps = [
  { icon: '📋', title: 'Consultation', desc: 'We assess your needs and provide expert recommendations.' },
  { icon: '📐', title: 'Planning',     desc: 'We design the best solution plan tailored to your space.' },
  { icon: '⚙️', title: 'Installation', desc: 'Our team installs with precision, safety and quality.' },
  { icon: '🛠️', title: 'Support',      desc: 'We provide ongoing support and maintenance.' },
];

const heroImages = [heroImg1, heroImg2, heroImg3, heroImg4, heroImg5, heroImg6];

export default function ServicesPage() {
  const [currentHeroImage, setCurrentHeroImage] = useState(0);

  // Auto-advance hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 4000); // 4 seconds per image

    return () => clearInterval(interval);
  }, []);

  const goToHeroImage = (index) => {
    setCurrentHeroImage(index);
  };
  return (
    <div className="sp">

      {/* ═══ 1. HERO ═══ */}
      <section className="sp-hero">
        <div className="sp-hero-slideshow">
          {heroImages.map((img, index) => (
            <div
              key={index}
              className={`sp-hero-slide ${index === currentHeroImage ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>
        <div className="sp-hero-overlay" />
        <div className="sp-hero-content">
          <span className="sp-eyebrow">OUR SERVICES</span>
          <h1>Smart Solutions.<br />Powerful Results.</h1>
          <p>We provide end-to-end electrical and lighting solutions designed to power homes, businesses, and industries with safety, efficiency, and innovation.</p>
          <Link to="/book-consultation" className="sp-hero-btn">Request a Quote →</Link>
        </div>

        {/* Image dot indicators */}
        <div className="sp-hero-controls">
          <div className="sp-image-dots">
            {heroImages.map((_, i) => (
              <button
                key={i}
                className={`sp-dot ${i === currentHeroImage ? 'active' : ''}`}
                onClick={() => goToHeroImage(i)}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 2. SERVICES IN DETAIL ═══ */}
      <section className="sp-section sp-detail-section">
        <div className="sp-container">
          <span className="sp-eyebrow center">OUR SERVICES IN DETAIL</span>
          <h2 className="sp-center-heading">Professional Electrical Solutions</h2>

          {/* Row 1 — Residential Power Solutions (image left, text right) */}
          <div className="sp-detail-row">
            <div className="sp-detail-img">
              <img src={residentialImg} alt="Residential Power Solutions" />
            </div>
            <div className="sp-detail-text">
              <h3>Residential Power Solutions</h3>
              <p className="sp-detail-desc">Transform your home with expert electrical solutions designed for modern living. From complete rewiring to smart lighting systems, we deliver safe, efficient, and aesthetically pleasing installations that enhance your daily comfort.</p>
              <div className="sp-features-grid">
                <div className="sp-feature-item">
                  <h4>Wiring & Modern Rewiring</h4>
                  <span>Complete electrical system upgrades</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Architectural & Outdoor Lighting</h4>
                  <span>Designer lighting solutions</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Smart Home Integration</h4>
                  <span>Intelligent switches and outlets</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Safety & Circuit Upgrades</h4>
                  <span>Advanced protection systems</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2 — Commercial Power Solutions (text left, image right) */}
          <div className="sp-detail-row reverse">
            <div className="sp-detail-img">
              <img src={commercialImg} alt="Commercial Power Solutions" />
            </div>
            <div className="sp-detail-text">
              <h3>Commercial Power Solutions</h3>
              <p className="sp-detail-desc">Power your business with robust electrical infrastructure engineered for maximum efficiency and reliability. Our commercial solutions ensure uninterrupted operations while optimizing energy consumption and reducing operational costs.</p>
              <div className="sp-features-grid">
                <div className="sp-feature-item">
                  <h4>Enterprise Power Systems</h4>
                  <span>High-capacity building infrastructure</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Distribution & Load Management</h4>
                  <span>Intelligent power distribution</span>
                </div>
                <div className="sp-feature-item">
                  <h4>LED Lighting Retrofits</h4>
                  <span>Energy-efficient commercial lighting</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Backup Power Integration</h4>
                  <span>Uninterruptible power solutions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3 — Industrial Power Solutions (image left, text right) */}
          <div className="sp-detail-row">
            <div className="sp-detail-img">
              <img src={industrialImg} alt="Industrial Power Solutions" />
            </div>
            <div className="sp-detail-text">
              <h3>Industrial Power Solutions</h3>
              <p className="sp-detail-desc">Drive your industrial operations with high-voltage electrical systems built for demanding environments. Our specialized solutions ensure compliance, safety, and optimal performance for manufacturing and industrial facilities.</p>
              <div className="sp-features-grid">
                <div className="sp-feature-item">
                  <h4>Heavy Machinery Integration</h4>
                  <span>Industrial equipment power systems</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Control Panel Engineering</h4>
                  <span>Custom PLC and automation wiring</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Safety & Emergency Systems</h4>
                  <span>Comprehensive protection protocols</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Maintenance & Compliance</h4>
                  <span>Preventative care and testing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4 — Solar Energy Systems (text left, image right) */}
          <div className="sp-detail-row reverse">
            <div className="sp-detail-img">
              <img src={solarImg} alt="Solar Energy Systems" />
            </div>
            <div className="sp-detail-text">
              <h3>Solar Energy Systems</h3>
              <p className="sp-detail-desc">Harness renewable energy with professionally designed solar installations that reduce costs and environmental impact. Our comprehensive solar solutions provide energy independence for residential, commercial, and industrial applications.</p>
              <div className="sp-features-grid">
                <div className="sp-feature-item">
                  <h4>Custom Solar Design</h4>
                  <span>Tailored panel installation systems</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Hybrid Energy Systems</h4>
                  <span>Grid-tied and off-grid solutions</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Battery Storage Integration</h4>
                  <span>Advanced energy storage solutions</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Performance Monitoring</h4>
                  <span>Real-time system optimization</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 5 — Smart Energy Solutions (image left, text right) */}
          <div className="sp-detail-row">
            <div className="sp-detail-img">
              <img src={smartImg} alt="Smart Energy Solutions" />
            </div>
            <div className="sp-detail-text">
              <h3>Smart Energy Solutions</h3>
              <p className="sp-detail-desc">Revolutionize your space with intelligent automation technologies that enhance convenience, optimize energy usage, and provide seamless control over your electrical systems from anywhere, anytime.</p>
              <div className="sp-features-grid">
                <div className="sp-feature-item">
                  <h4>Intelligent Lighting Control</h4>
                  <span>Automated lighting management</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Motion & Presence Detection</h4>
                  <span>Smart sensor integration</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Energy Usage Analytics</h4>
                  <span>Real-time consumption monitoring</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Remote Control Systems</h4>
                  <span>Mobile app and scheduling</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 6 — Maintenance & Technical Support (text left, image right) */}
          <div className="sp-detail-row reverse">
            <div className="sp-detail-img">
              <img src={maintenanceImg} alt="Maintenance & Technical Support" />
            </div>
            <div className="sp-detail-text">
              <h3>Maintenance & Technical Support</h3>
              <p className="sp-detail-desc">Ensure peak performance with our comprehensive maintenance and support services. Our commitment extends beyond installation with proactive care, rapid diagnostics, and expert technical support to maximize system longevity.</p>
              <div className="sp-features-grid">
                <div className="sp-feature-item">
                  <h4>Preventive Care Programs</h4>
                  <span>Scheduled maintenance and inspections</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Advanced Diagnostics</h4>
                  <span>Electrical fault analysis and resolution</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Safety & Compliance Testing</h4>
                  <span>Comprehensive system evaluations</span>
                </div>
                <div className="sp-feature-item">
                  <h4>Emergency Response</h4>
                  <span>24/7 repair and support services</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 3. WHY CHOOSE US + WORK PROCESS ═══ */}
      <section className="sp-section sp-bottom-section">
        <div className="sp-container">
          
          {/* Why Choose Us */}
          <div className="sp-why-section">
            <div className="sp-why-content">
              <div className="sp-why-text">
                <span className="sp-eyebrow">WHY CHOOSE DE-LIGHTWAY</span>
                <h3>Excellence Built on Trust & Expertise</h3>
                <p>With years of experience and a commitment to quality, we deliver electrical solutions that exceed expectations while ensuring safety and reliability in every project.</p>
                
                <div className="sp-advantages-grid">
                  <div className="sp-advantage-item">
                    <div className="sp-advantage-number">01</div>
                    <div className="sp-advantage-content">
                      <h4>Licensed & Certified Professionals</h4>
                      <span>Fully qualified electricians with industry certifications</span>
                    </div>
                  </div>
                  
                  <div className="sp-advantage-item">
                    <div className="sp-advantage-number">02</div>
                    <div className="sp-advantage-content">
                      <h4>Premium Materials & Craftsmanship</h4>
                      <span>High-grade components with meticulous attention to detail</span>
                    </div>
                  </div>
                  
                  <div className="sp-advantage-item">
                    <div className="sp-advantage-number">03</div>
                    <div className="sp-advantage-content">
                      <h4>Guaranteed On-Time Completion</h4>
                      <span>Project timelines met with professional efficiency</span>
                    </div>
                  </div>
                  
                  <div className="sp-advantage-item">
                    <div className="sp-advantage-number">04</div>
                    <div className="sp-advantage-content">
                      <h4>24/7 Technical Support</h4>
                      <span>Round-the-clock assistance and emergency services</span>
                    </div>
                  </div>
                  
                  <div className="sp-advantage-item">
                    <div className="sp-advantage-number">05</div>
                    <div className="sp-advantage-content">
                      <h4>Transparent & Fair Pricing</h4>
                      <span>No hidden costs with detailed project estimates</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="sp-why-img">
                <img src={whyImg} alt="Professional electrical work" />
              </div>
            </div>
          </div>

          {/* Work Process */}
          <div className="sp-process-section">
            <div className="sp-process-header">
              <span className="sp-eyebrow center">OUR PROVEN PROCESS</span>
              <h3>From Consultation to Completion</h3>
              <p>Our systematic approach ensures every project is delivered with precision, quality, and complete client satisfaction.</p>
            </div>
            
            <div className="sp-process-flow">
              <div className="sp-process-step">
                <div className="sp-step-number">01</div>
                <div className="sp-step-content">
                  <h4>Initial Consultation</h4>
                  <p>Comprehensive assessment of your electrical needs with expert recommendations and feasibility analysis.</p>
                </div>
              </div>
              
              <div className="sp-process-connector"></div>
              
              <div className="sp-process-step">
                <div className="sp-step-number">02</div>
                <div className="sp-step-content">
                  <h4>System Design & Planning</h4>
                  <p>Detailed engineering design tailored to your space, requirements, and budget with precise technical specifications.</p>
                </div>
              </div>
              
              <div className="sp-process-connector"></div>
              
              <div className="sp-process-step">
                <div className="sp-step-number">03</div>
                <div className="sp-step-content">
                  <h4>Professional Installation</h4>
                  <p>Expert installation by certified technicians using premium materials and adhering to all safety protocols.</p>
                </div>
              </div>
              
              <div className="sp-process-connector"></div>
              
              <div className="sp-process-step">
                <div className="sp-step-number">04</div>
                <div className="sp-step-content">
                  <h4>Testing & Support</h4>
                  <p>Comprehensive system testing, client training, and ongoing maintenance support for optimal performance.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* ═══ 4. CTA BANNER ═══ */}
      <section className="sp-cta-banner">
        <div className="sp-container sp-cta-inner">
          <div className="sp-cta-left">
            <div className="sp-cta-logo">
              <div className="sp-logo-symbol"></div>
            </div>
            <div className="sp-cta-content">
              <h3>Ready to Power Your Next Project?</h3>
              <p>Partner with De-lightway Electrical for professional solutions that deliver results. Get your free consultation today.</p>
            </div>
          </div>
          <Link to="/book-consultation" className="sp-cta-btn">Book Free Consultation</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

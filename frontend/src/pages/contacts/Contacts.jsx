import React, { useState } from 'react';
import './Contacts.css';
import FAQSection from '../../components/FAQSection';
import Footer from '../../components/Footer';

const serviceOptions = [
  'Residential Wiring & Rewiring',
  'Commercial Electrical Installation',
  'Industrial Power Systems',
  'Lighting Design & Installation',
  'Smart Home & Automation',
  'Solar Power Systems',
  'Security & CCTV Systems',
  'Maintenance & Support',
  'Other',
];

const timeOptions = [
  'Morning (7am – 11am)',
  'Afternoon (12pm – 4pm)',
  'Evening (5pm – 7pm)',
  'Weekends Only',
  'Flexible / Any Time',
];

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    service: '',
    location: '',
    installationTime: '',
    details: '',
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    
    // Validate required fields
    if (!formData.name || !formData.whatsapp) {
      setStatus('error');
      setLoading(false);
      return;
    }
    
    // Create WhatsApp message
    const whatsappMessage = `🔌 ELECTRICAL SERVICE REQUEST

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CLIENT DETAILS
• Name: ${formData.name}
• WhatsApp: ${formData.whatsapp}
• Location: ${formData.location || 'Not specified'}

SERVICE REQUIREMENTS
• Service Type: ${formData.service || 'General electrical service'}
• Preferred Time: ${formData.installationTime || 'Flexible scheduling'}

PROJECT DETAILS
${formData.details || 'No additional specifications provided'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📞 Request Type: Free Consultation & Quote
⏰ Submitted: ${new Date().toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })}

Looking forward to discussing this project with your team!`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/2349032284400?text=${encodedMessage}`;

    // Always show success and redirect to WhatsApp
    setStatus('success');
    setFormData({
      name: '',
      whatsapp: '',
      service: '',
      location: '',
      installationTime: '',
      details: '',
    });
    
    // Try to save to backend (optional - won't affect user experience if it fails)
    try {
      const apiBaseUrl =
        import.meta.env.VITE_API_URL ||
        (import.meta.env.DEV ? 'http://localhost:5000' : '');
      await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch (error) {
      // Backend save failed, but we don't show error to user since WhatsApp redirect still works
      console.log('Backend save failed:', error);
    }
    
    // Redirect to WhatsApp after a short delay
    setTimeout(() => {
      window.open(whatsappURL, '_blank');
    }, 1500);
    
    setLoading(false);
  };

  return (
    <div className="contacts-page">
      
      {/* Contact Section */}
      <section className="contacts-body">
        <div className="page-container">
          <div className="cs-heading-wrap">
            <h2 className="cs-title">Ready to <em className="script-text">power up</em> your next project</h2>
            <p className="cs-subtitle">
              Fill in your details below and our team will reach out within 24 hours.
            </p>
          </div>

          <div className="cs-card">
            <form className="cs-form" onSubmit={handleSubmit} noValidate>

              {/* Row 1 — Name + WhatsApp */}
              <div className="cs-row">
                <div className="cs-field">
                  <label htmlFor="cs-name">Full Name</label>
                  <input
                    id="cs-name"
                    type="text"
                    name="name"
                    placeholder="e.g. Paul Olawale"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>

                <div className="cs-field">
                  <label htmlFor="cs-whatsapp">
                    WhatsApp Number
                    <span className="cs-preferred">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.886a.75.75 0 0 0 .921.916l6.102-1.57A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.73 9.73 0 0 1-4.96-1.355l-.356-.212-3.693.949.98-3.594-.232-.37A9.712 9.712 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>
                      Preferred
                    </span>
                  </label>
                  <div className="cs-whatsapp-wrap">
                    <span className="cs-wa-icon">
                      <svg viewBox="0 0 24 24" fill="#25D366" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.523 5.84L.057 23.886a.75.75 0 0 0 .921.916l6.102-1.57A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.73 9.73 0 0 1-4.96-1.355l-.356-.212-3.693.949.98-3.594-.232-.37A9.712 9.712 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/></svg>
                    </span>
                    <input
                      id="cs-whatsapp"
                      type="tel"
                      name="whatsapp"
                      placeholder="0903 228 4400"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                  </div>
                  <p className="cs-hint">We'll follow up on WhatsApp for faster response</p>
                </div>
              </div>

              {/* Row 2 — Service + Location */}
              <div className="cs-row">
                <div className="cs-field">
                  <label htmlFor="cs-service">Service Needed</label>
                  <select
                    id="cs-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service...</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="cs-field">
                  <label htmlFor="cs-location">Your Location / State</label>
                  <input
                    id="cs-location"
                    type="text"
                    name="location"
                    placeholder="e.g. Oshodi, Lagos"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Row 3 — Installation Time (full width) */}
              <div className="cs-field">
                <label htmlFor="cs-time">Preferred Installation Time</label>
                <select
                  id="cs-time"
                  name="installationTime"
                  value={formData.installationTime}
                  onChange={handleChange}
                >
                  <option value="">Select a time range</option>
                  {timeOptions.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Row 4 — Details (full width) */}
              <div className="cs-field">
                <label htmlFor="cs-details">Installation Details</label>
                <textarea
                  id="cs-details"
                  name="details"
                  placeholder="Tell us more — property type, estimated load, current setup, special requirements, etc."
                  value={formData.details}
                  onChange={handleChange}
                  rows={5}
                />
              </div>

              {status === 'success' && (
                <p className="cs-feedback success">✓ Request sent! Redirecting you to WhatsApp...</p>
              )}
              {status === 'error' && (
                <p className="cs-feedback error">✗ Something went wrong. Please try again.</p>
              )}

              <button type="submit" className="cs-submit-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Request'}
              </button>

              <p className="cs-privacy">
                🔒 Your info is private. We'll only use it to coordinate your installation.
              </p>

            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      <Footer />
    </div>
  );
};

export default Contacts;
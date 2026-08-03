import React, { useState } from 'react';
import './FAQSection.css';

const faqs = [
  {
    question: 'How long does a typical electrical installation take?',
    answer: 'Most residential installations are completed within 1–2 days. Larger commercial or industrial projects are scoped during consultation and timelines are agreed upfront.'
  },
  {
    question: 'Do you offer free site assessments?',
    answer: 'Yes. We provide free, no-obligation site assessments. One of our certified engineers will visit, evaluate your needs, and provide a detailed quote at no cost.'
  },
  {
    question: 'Are your electricians licensed and certified?',
    answer: 'All our electricians are fully licensed, insured, and trained to the highest industry standards. We comply with all local electrical codes and safety regulations.'
  },
  {
    question: 'Can you handle both residential and commercial projects?',
    answer: 'Absolutely. We serve homeowners, businesses, and industrial facilities. From a single room rewire to a full commercial fit-out, our team is equipped for any scale.'
  },
  {
    question: 'What areas do you currently serve?',
    answer: 'We currently operate across Lagos and surrounding states. Contact us to confirm availability in your specific location.'
  },
  {
    question: 'Do you provide after-installation support?',
    answer: 'Yes. We offer ongoing maintenance packages and 24/7 support for emergencies. Your safety after installation is just as important to us as the work itself.'
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  // Split into two columns
  const col1 = faqs.filter((_, i) => i % 2 === 0);
  const col2 = faqs.filter((_, i) => i % 2 !== 0);

  return (
    <section className="faq-section">
      <div className="page-container">
        <h2 className="faq-title">FAQs</h2>

        <div className="faq-grid">
          {[col1, col2].map((col, ci) => (
            <div key={ci} className="faq-col">
              {col.map((item, li) => {
                const globalIndex = ci === 0 ? li * 2 : li * 2 + 1;
                const isOpen = openIndex === globalIndex;
                return (
                  <div
                    key={globalIndex}
                    className={`faq-item ${isOpen ? 'open' : ''}`}
                    onClick={() => toggle(globalIndex)}
                  >
                    <div className="faq-question">
                      <span className="faq-arrow">
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points={isOpen ? "6 15 12 9 18 15" : "6 9 12 15 18 9"} />
                        </svg>
                      </span>
                      {item.question}
                    </div>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="faq-footer">
          <span className="faq-footer-text">Have a different question?</span>
          <a href="/contacts" className="faq-browse-btn">Contact Us</a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

import React from 'react';
import Hero from '../../components/Hero';
import HomeServices from './HomeServices';
import ProjectCards from './ProjectCards';
import Clients from '../../components/Clients';
import CTASection from '../../components/CTASection';
import FAQSection from '../../components/FAQSection';
import ContactSection from '../../components/ContactSection';
import Footer from '../../components/Footer';
import QuotePopup from '../../components/QuotePopup';
import CookieBanner from '../../components/CookieBanner';

const Home = () => (
  <div className="home-page">
    <Hero />
    <HomeServices />
    <ProjectCards />
    <Clients />
    <CTASection />
    <FAQSection />
    <ContactSection />
    <Footer />
    <QuotePopup />
    <CookieBanner />
  </div>
);

export default Home;

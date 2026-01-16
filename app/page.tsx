'use client';

import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import TechnologySection from './components/TechnologySection';

const SleepAppHomepage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <HowItWorks />    
      <TechnologySection />
      <CTASection />
      {/* <Testimonials /> */}

      <Footer />
    </div>
  );
};

export default SleepAppHomepage;

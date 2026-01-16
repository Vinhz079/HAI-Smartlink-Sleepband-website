'use client';

import React from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import TechnologySection from '../components/TechnologySection';
import CTASection from '../components/CTASection';
import FAQSection from '../components/FAQSection';
import TechnicalSpecs from '../components/TechnicalSpecs';
import ComparisonTable from '../components/ComparisonTable';

const ProductPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <CTASection />
      <TechnologySection />
      <ComparisonTable />
      <TechnicalSpecs />
      <FAQSection />      
      <Footer />
    </div>
  );
};

export default ProductPage;

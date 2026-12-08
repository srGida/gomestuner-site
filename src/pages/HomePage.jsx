import React from 'react';
import FullPageScroll from '../components/FullPageScroll';
import Hero from '../components/Hero';
import ServicesGrid from '../components/ServicesGrid';
import GallerySection from '../components/GallerySection';
import QASection from '../components/QASection';
import TestimonialsSection from '../components/TestimonialsSection';
import SEO from '../components/SEO';

const sectionNames = ['Início', 'Serviços', 'Portfólio', 'Depoimentos', 'Dúvidas'];

const HomePage = () => {
  return (
    <>
      <SEO isHome={true} />
      <FullPageScroll sectionNames={sectionNames}>
        <Hero />
        <ServicesGrid />
        <GallerySection />
        <TestimonialsSection />
        <QASection />
      </FullPageScroll>
    </>
  );
};

export default HomePage;

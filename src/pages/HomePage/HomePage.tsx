import React from 'react';

// Atoms
import Hero from '../../components/atoms/Hero';

// Molecules
import Header from '../../components/molecules/Header';
import Features from '../../components/molecules/Features';
import Stats from '../../components/molecules/Stats';
import Footer from '../../components/molecules/Footer';

const Homepage = () => {
  return (
    <div className="gradient-bg">
      <Header />
      <main>
        <Hero />
        <Features />
        <Stats />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
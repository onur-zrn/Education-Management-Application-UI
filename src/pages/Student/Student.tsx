import React from 'react';

import Hero from '../../pages/Student/StudentHero';

import Header from '../../pages/Student/StudentHeader';
import Features from '../../pages/Student/StudentFeatures';
import Announcements from '../../pages/Student/Announcements';

import Footer from '../../components/molecules/Footer';

const Students = () => {
  return (
    <div className="gradient-bg">
      <Header />
      <main>
        <Hero />
        <Features />
        <Announcements />
      </main>
      <Footer />
    </div>
  );
};

export default Students;
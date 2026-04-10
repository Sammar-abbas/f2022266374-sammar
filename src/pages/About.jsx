import React from 'react';
import Navbar from '../components/Navbar';
import AboutContent from '../components/AboutContent';
import Footer from '../components/Footer';

function About() {
  return (
    <div className="bg-dark">
      <Navbar />
      <AboutContent />
      <Footer />
    </div>
  );
}

export default About;

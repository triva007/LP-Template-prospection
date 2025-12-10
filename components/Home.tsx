import React from 'react';
import Hero from './Hero';
import About from './About';
import Services from './Services';
import Stats from './Stats';
import Projects from './Projects';
import BeforeAfter from './BeforeAfter';
import Process from './Process';
import Testimonials from './Testimonials';
import Contact from './Contact';
import FAQ from './FAQ';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <BeforeAfter />
      <Process />
      <Projects />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
};

export default Home;
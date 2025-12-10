import React from 'react';
import { Phone, FileText } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stats from './components/Stats';
import Projects from './components/Projects';
import BeforeAfter from './components/BeforeAfter';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { PHONE_NUMBER } from './constants';

const MobileStickyCTA: React.FC = () => (
  <div className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 p-3 md:hidden flex gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] pb-safe">
    <a 
      href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} 
      className="flex-1 bg-brand-600 active:bg-brand-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
    >
      <Phone className="w-5 h-5 fill-current" />
      Appeler
    </a>
    <a 
      href="#contact" 
      className="flex-1 bg-dark-900 active:bg-dark-800 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95"
    >
      <FileText className="w-5 h-5" />
      Devis 
    </a>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-brand-500 selection:text-white pb-20 md:pb-0">
      <Header />
      <main>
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
      </main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
};

export default App;
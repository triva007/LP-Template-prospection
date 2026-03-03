import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Hammer, Shield, Star, Clock, ChevronRight } from 'lucide-react';
import { NAV_LINKS, PHONE_NUMBER, APP_NAME } from '../constants';
import Button from './ui/Button';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed w-full z-50 top-0">
      {/* Top Trust Bar */}
      <div className={`transition-all duration-500 overflow-hidden ${isScrolled ? 'h-0 opacity-0' : 'h-auto opacity-100'}`}>
        <div className="bg-dark-900 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-2">
              {/* Left trust signals */}
              <div className="hidden md:flex items-center gap-6 text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-brand-500" />
                  <span>Certifié RGE Qualibat</span>
                </div>
                <div className="w-px h-3 bg-gray-700"></div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-brand-500" />
                  <span>Garantie Décennale</span>
                </div>
                <div className="w-px h-3 bg-gray-700"></div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-500" />
                  <span>Urgences 7j/7</span>
                </div>
              </div>

              {/* Center scrolling on mobile */}
              <div className="flex md:hidden items-center gap-1.5 text-xs text-gray-400">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span>4.9/5 sur Google · 124 avis vérifiés</span>
              </div>

              {/* Right: Rating */}
              <div className="hidden md:flex items-center gap-1.5 text-xs text-gray-300">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="font-semibold text-white">4.9/5</span>
                <span className="text-gray-500">· 124 avis Google vérifiés</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-black/5 py-2' : 'bg-transparent py-3'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <a href="#home" className="flex-shrink-0 flex items-center gap-2.5 group">
              <div className={`p-2 rounded-xl transition-all duration-300 ${isScrolled ? 'bg-brand-600 shadow-md shadow-brand-500/30' : 'bg-white/10 backdrop-blur-sm border border-white/20'}`}>
                <Hammer className={`h-5 w-5 transition-colors ${isScrolled ? 'text-white' : 'text-white'}`} />
              </div>
              <div>
                <span className={`font-heading font-bold text-xl tracking-tight transition-colors block leading-none ${isScrolled ? 'text-dark-900' : 'text-white'}`}>
                  {APP_NAME}
                </span>
                <span className={`text-[10px] tracking-widest uppercase font-medium transition-colors ${isScrolled ? 'text-brand-600' : 'text-brand-300'}`}>
                  Expert Couvreur
                </span>
              </div>
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`relative px-3 py-2 font-medium text-sm transition-all rounded-lg group ${isScrolled ? 'text-gray-700 hover:text-brand-600 hover:bg-brand-50' : 'text-gray-200 hover:text-white hover:bg-white/10'}`}
                >
                  {link.label}
                  <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-4 rounded-full transition-all duration-300 ${isScrolled ? 'bg-brand-500' : 'bg-white'}`}></span>
                </a>
              ))}
            </div>

            {/* CTA Desktop */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className={`flex items-center gap-2 text-sm font-semibold transition-all px-3 py-2 rounded-lg ${isScrolled ? 'text-dark-900 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              >
                <div className={`p-1 rounded-full ${isScrolled ? 'bg-brand-100' : 'bg-white/20'}`}>
                  <Phone className="w-3.5 h-3.5 text-brand-600" />
                </div>
                {PHONE_NUMBER}
              </a>
              <a
                href="#contact"
                className="btn-premium inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5"
              >
                Devis Gratuit
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden p-2 rounded-lg transition-all ${isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
              aria-label="Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-white border-t border-gray-100 shadow-xl">
            {/* Trust signals mobile */}
            <div className="flex items-center justify-center gap-4 py-3 bg-brand-50 border-b border-brand-100 text-xs text-brand-700">
              <div className="flex items-center gap-1"><Shield className="w-3 h-3" /><span>RGE Qualibat</span></div>
              <div className="w-px h-3 bg-brand-200"></div>
              <div className="flex items-center gap-1"><Shield className="w-3 h-3" /><span>Décennale</span></div>
              <div className="w-px h-3 bg-brand-200"></div>
              <div className="flex items-center gap-1"><Clock className="w-3 h-3" /><span>7j/7</span></div>
            </div>

            <div className="px-4 py-3 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                >
                  {link.label}
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </a>
              ))}
            </div>

            <div className="px-4 pb-4 pt-2 space-y-3 border-t border-gray-100">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 w-full py-3 border-2 border-gray-200 rounded-xl text-dark-900 font-semibold hover:border-brand-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-600" />
                {PHONE_NUMBER}
              </a>
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all"
              >
                Demander un devis gratuit
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

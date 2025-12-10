import React from 'react';
import { Hammer, Facebook, Instagram, Linkedin, ShieldCheck, MapPin, ChevronRight } from 'lucide-react';
import { APP_NAME, SEO_CITIES_DATA, SEO_SERVICES_DATA } from '../constants';
import { Link } from 'wouter';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-white pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-brand-600 p-2 rounded-lg">
                <Hammer className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-heading font-bold text-white">{APP_NAME}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire de confiance pour tous travaux de couverture, isolation et zinguerie. Une qualité artisanale garantie 10 ans.
            </p>
            <div className="flex items-center gap-4 pt-2">
                <div className="flex flex-col items-center p-2 bg-white/5 rounded border border-white/10">
                    <span className="text-xs font-bold text-brand-400">RGE QUALIBAT</span>
                    <span className="text-[10px] text-gray-500">Certifié</span>
                </div>
                 <div className="flex flex-col items-center p-2 bg-white/5 rounded border border-white/10">
                    <span className="text-xs font-bold text-brand-400">DÉCENNALE</span>
                    <span className="text-[10px] text-gray-500">Assuré</span>
                </div>
            </div>
          </div>

          {/* Zones d'intervention Rapides */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-500" />
                Villes Principales
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-sm text-gray-400">
              {SEO_CITIES_DATA.slice(0, 5).map((city, idx) => (
                  <li key={idx} className="hover:text-brand-400 transition-colors">
                      <Link href={`/expert/renovation-toiture/${city.slug}`}>
                        Couvreur {city.name}
                      </Link>
                  </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Nos Expertises</h4>
            <ul className="space-y-3 text-sm text-gray-400">
                {SEO_SERVICES_DATA.map((s, idx) => (
                    <li key={idx} className="hover:text-white transition-colors">
                        <Link href={`/expert/${s.slug}/versailles`}>
                            {s.title}
                        </Link>
                    </li>
                ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-white">Nous Suivre</h4>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all">
                <Facebook className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all">
                <Instagram className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all">
                <Linkedin className="w-5 h-5"/>
              </a>
            </div>
            <p className="text-xs text-gray-500">
                SIRET : 123 456 789 00012 <br/>
                TVA : FR 12 345678900
            </p>
          </div>
        </div>
        
        {/* SEO INTERNAL MESHING (MAILLAGE INTERNE) */}
        <div className="border-t border-gray-800 pt-10 pb-6">
            <h5 className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-6">Nos zones d'intervention par métier</h5>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-2">
                {SEO_CITIES_DATA.map((city) => (
                    SEO_SERVICES_DATA.map((service) => (
                        <Link 
                            key={`${city.slug}-${service.slug}`} 
                            href={`/expert/${service.slug}/${city.slug}`}
                            className="text-[10px] text-gray-600 hover:text-brand-500 transition-colors flex items-center"
                        >
                            <ChevronRight className="w-3 h-3 mr-1 opacity-50" />
                            {service.shortTitle} {city.name}
                        </Link>
                    ))
                ))}
            </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">Plan du site</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
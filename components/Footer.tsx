import React from 'react';
import { Hammer, Facebook, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { APP_NAME, CITIES, PHONE_NUMBER, CONTACT_EMAIL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-white pt-24 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand & Description */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-brand-600 p-2 rounded-lg">
                <Hammer className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-heading font-bold text-white">{APP_NAME}</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire de confiance pour tous travaux de couverture, isolation et zinguerie en Île-de-France.
            </p>
            
            <div className="flex flex-col gap-3 pt-2">
                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="flex items-center gap-3 text-gray-300 hover:text-brand-500 transition-colors">
                    <Phone className="w-5 h-5 text-brand-600" />
                    <span className="font-bold">{PHONE_NUMBER}</span>
                </a>
                 <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-gray-300 hover:text-brand-500 transition-colors">
                    <Mail className="w-5 h-5 text-brand-600" />
                    <span className="text-sm">{CONTACT_EMAIL}</span>
                </a>
            </div>

            <div className="flex items-center gap-4 pt-4">
                <div className="flex flex-col items-center justify-center w-16 h-16 bg-white/5 rounded border border-white/10">
                    <span className="text-xs font-bold text-brand-400">RGE</span>
                    <span className="text-[9px] text-gray-500 uppercase">Qualibat</span>
                </div>
                 <div className="flex flex-col items-center justify-center w-16 h-16 bg-white/5 rounded border border-white/10">
                    <span className="text-xs font-bold text-brand-400">10 ANS</span>
                    <span className="text-[9px] text-gray-500 uppercase">Garantie</span>
                </div>
            </div>
          </div>

          {/* Zones d'intervention */}
          <div className="lg:col-span-2">
            <h4 className="font-bold text-lg mb-8 text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-500" />
                Zones d'intervention (Île-de-France)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-gray-400">
                {CITIES.map((city, idx) => (
                    <li key={idx} className="hover:text-brand-400 transition-colors cursor-default flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-600"></span>
                        {city}
                    </li>
                ))}
                </ul>
                
                {/* Visual Map Placeholder */}
                <div className="bg-gray-800 rounded-xl overflow-hidden relative h-40 md:h-auto border border-gray-700 group">
                    {/* Abstract map representation */}
                    <div className="absolute inset-0 bg-[#242f3e] opacity-80"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-600"></span>
                        </div>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md px-3 py-1 rounded text-xs font-bold text-white border border-white/10">
                        Siège Social
                    </div>
                </div>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">Nous Suivre</h4>
            <div className="flex space-x-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all transform hover:scale-110">
                <Facebook className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all transform hover:scale-110">
                <Instagram className="w-5 h-5"/>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-all transform hover:scale-110">
                <Linkedin className="w-5 h-5"/>
              </a>
            </div>
            <div className="text-xs text-gray-500 space-y-2">
                <p>SIRET : 803 123 456 00021</p>
                <p>RC PRO : MAAF PRO n°12345678</p>
                <p>TVA : FR 12 803123456</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
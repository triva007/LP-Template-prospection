import React from 'react';
import { Hammer, Facebook, Instagram, Linkedin, Shield, MapPin, Phone, Mail, ChevronRight, Star } from 'lucide-react';
import { APP_NAME, CITIES, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-gray-800/50">

      {/* Pre-footer CTA band */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700"></div>
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '20px 20px'}}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                ))}
                <span className="text-white/70 text-sm ml-2">4.9/5 · 124 avis Google</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                Votre toit mérite le meilleur.
              </h3>
              <p className="text-brand-100 mt-2 text-sm">
                Diagnostic gratuit · Devis sous 24h · Intervention en Île-de-France
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold rounded-xl transition-all"
              >
                <Phone className="w-4 h-4" />
                {PHONE_NUMBER}
              </a>
              <a
                href="#contact"
                className="btn-premium inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-gray-50 text-brand-700 font-bold rounded-xl shadow-xl shadow-dark-900/20 transition-all hover:-translate-y-0.5"
              >
                Devis Gratuit
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-brand-600 p-2.5 rounded-xl shadow-lg shadow-brand-500/20">
                <Hammer className="text-white w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-heading font-bold text-white block leading-none">{APP_NAME}</span>
                <span className="text-[10px] text-brand-400 uppercase tracking-widest font-semibold">Expert Couvreur</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire de confiance pour tous travaux de couverture, isolation et zinguerie. Une qualité artisanale garantie 10 ans.
            </p>
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center px-3 py-2 bg-white/5 rounded-xl border border-white/8 hover:border-brand-500/30 transition-colors cursor-default">
                <Shield className="w-4 h-4 text-brand-400 mb-1" />
                <span className="text-[9px] font-bold text-brand-400 uppercase tracking-wider">RGE</span>
                <span className="text-[8px] text-gray-600">Qualibat</span>
              </div>
              <div className="flex flex-col items-center px-3 py-2 bg-white/5 rounded-xl border border-white/8 hover:border-brand-500/30 transition-colors cursor-default">
                <Shield className="w-4 h-4 text-brand-400 mb-1" />
                <span className="text-[9px] font-bold text-brand-400 uppercase tracking-wider">10 ANS</span>
                <span className="text-[8px] text-gray-600">Décennale</span>
              </div>
              <div className="flex flex-col items-center px-3 py-2 bg-white/5 rounded-xl border border-white/8 hover:border-yellow-400/30 transition-colors cursor-default">
                <Star className="w-4 h-4 text-yellow-400 mb-1 fill-yellow-400" />
                <span className="text-[9px] font-bold text-yellow-400 uppercase tracking-wider">4.9/5</span>
                <span className="text-[8px] text-gray-600">Google</span>
              </div>
            </div>
          </div>

          {/* Zones */}
          <div>
            <h4 className="font-bold text-base mb-5 text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-500" />
              Zones d'intervention
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-400">
              {CITIES.map((city, idx) => (
                <li key={idx} className="hover:text-brand-400 transition-colors cursor-default flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-brand-600 flex-shrink-0"></div>
                  {city}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-base mb-5 text-white">Nos Expertises</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                "Rénovation de toiture",
                "Isolation des combles",
                "Pose de velux",
                "Zinguerie & Gouttières",
                "Recherche de fuite",
              ].map((service, i) => (
                <li key={i} className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer group">
                  <ChevronRight className="w-3 h-3 text-brand-600 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-bold text-base mb-5 text-white">Contact</h4>
            <div className="space-y-4 mb-7">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-brand-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">{PHONE_NUMBER}</span>
              </a>
              <a
                href="#contact"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 group-hover:bg-brand-600 flex items-center justify-center transition-colors flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Nous écrire</span>
              </a>
            </div>

            <h5 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Réseaux sociaux</h5>
            <div className="flex gap-3 mb-6">
              {[
                { icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                { icon: <Instagram className="w-4 h-4" />, label: "Instagram" },
                { icon: <Linkedin className="w-4 h-4" />, label: "LinkedIn" },
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <p className="text-[11px] text-gray-600 leading-relaxed">
              SIRET : 123 456 789 00012<br/>
              TVA : FR 12 345678900
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. Tous droits réservés.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gray-400 transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Plan du site</a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;

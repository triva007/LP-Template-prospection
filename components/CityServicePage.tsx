import React, { useEffect } from 'react';
import { useRoute } from 'wouter';
import { SEO_CITIES_DATA, SEO_SERVICES_DATA } from '../constants';
import Hero from './Hero';
import Stats from './Stats';
import About from './About';
import Services from './Services';
import BeforeAfter from './BeforeAfter';
import Testimonials from './Testimonials';
import Contact from './Contact';
import FAQ from './FAQ';
import Button from './ui/Button';
import { CheckCircle2, MapPin } from 'lucide-react';

const CityServicePage: React.FC = () => {
  const [match, params] = useRoute('/expert/:serviceSlug/:citySlug');

  if (!match || !params) return null;

  const service = SEO_SERVICES_DATA.find(s => s.slug === params.serviceSlug);
  const city = SEO_CITIES_DATA.find(c => c.slug === params.citySlug);

  // Si l'URL n'existe pas dans nos datas, on pourrait rediriger, mais ici on affiche une erreur propre ou on fallback
  if (!service || !city) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page introuvable</h1>
        <p className="text-gray-600 mb-8">La page que vous recherchez n'existe pas ou a été déplacée.</p>
        <Button href="/">Retour à l'accueil</Button>
      </div>
    );
  }

  // Contenu Dynamique SEO
  const pageTitle = `${service.heroTitle} à ${city.name} <br/><span class="text-brand-500">(${city.zip})</span>`;
  const pageSubtitle = `Vous habitez à ${city.name} ? Profitez de notre expertise en ${service.title.toLowerCase()}. Intervention rapide dans tout le ${city.dept}. Devis gratuit sous 24h.`;

  return (
    <>
      <Hero 
        customTitle={pageTitle}
        customSubtitle={pageSubtitle}
        customCity={city.name}
        isSEO={true}
      />
      
      {/* Section Spécifique Locale SEO */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2">
                    <h2 className="text-brand-600 font-bold uppercase tracking-widest text-sm mb-3">
                        Intervention à {city.name} ({city.zip})
                    </h2>
                    <h3 className="text-3xl font-heading font-bold text-dark-900 mb-6">
                        Votre expert {service.shortTitle} local
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        Toiture Prestige est fier de servir les résidents de <strong>{city.name}</strong>. 
                        Nous connaissons parfaitement les spécificités architecturales du département <strong>{city.dept}</strong> et les contraintes d'urbanisme locales.
                    </p>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        Que vous soyez près du centre-ville ou en périphérie de {city.name}, notre équipe mobile intervient rapidement pour tous vos besoins en <strong>{service.title.toLowerCase()}</strong>.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-dark-900 font-medium">
                                <CheckCircle2 className="w-5 h-5 text-brand-500 flex-shrink-0" />
                                {feature}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="md:w-1/2 bg-gray-50 rounded-2xl p-8 border border-gray-100 relative overflow-hidden">
                    <MapPin className="w-64 h-64 text-gray-200 absolute -bottom-10 -right-10 opacity-50 rotate-[-15deg]" />
                    <h4 className="text-xl font-bold text-dark-900 mb-4 relative z-10">Pourquoi choisir Toiture Prestige à {city.name} ?</h4>
                    <ul className="space-y-4 relative z-10">
                        <li className="flex gap-3">
                            <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs flex-shrink-0">1</span>
                            <span className="text-sm text-gray-600"><strong>Proximité :</strong> Nous sommes basés en Île-de-France et intervenons régulièrement à {city.name}.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs flex-shrink-0">2</span>
                            <span className="text-sm text-gray-600"><strong>Réactivité :</strong> En cas d'urgence à {city.zip}, nous pouvons être sur place très rapidement.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="w-6 h-6 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs flex-shrink-0">3</span>
                            <span className="text-sm text-gray-600"><strong>Suivi :</strong> Un interlocuteur unique dédié à votre chantier sur {city.name}.</span>
                        </li>
                    </ul>
                    <div className="mt-8 relative z-10">
                        <Button href="#contact" className="w-full justify-center">Demander un devis pour ma maison à {city.name}</Button>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <Stats />
      <BeforeAfter />
      <Services /> {/* On garde les autres services pour le cross-selling */}
      <Testimonials />
      <Contact />
      <FAQ />
    </>
  );
};

export default CityServicePage;
import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight, ChevronRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gray-50/50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-brand-500"></div>
            <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Notre Savoir-Faire</span>
            <div className="h-px w-8 bg-brand-500"></div>
          </div>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark-900 mb-6 leading-tight">
            Des solutions techniques <br/>et durables
          </h3>
          <p className="text-lg text-gray-500 leading-relaxed font-light">
            De la simple réparation à la réfection complète, nous apportons le même soin à chaque intervention.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-500 border border-gray-100 hover:border-brand-100 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <div className="absolute inset-0 bg-dark-900/20 group-hover:bg-dark-900/10 transition-colors z-10"></div>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                {/* Index badge */}
                <div className="absolute top-4 left-4 z-20 glass rounded-xl px-3 py-1.5 text-white text-xs font-bold uppercase tracking-wider">
                  0{index + 1}
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-brand-50 group-hover:bg-brand-600 rounded-xl flex items-center justify-center text-brand-600 group-hover:text-white transition-all duration-300 flex-shrink-0 shadow-sm">
                    {service.icon}
                  </div>
                  <h4 className="text-xl font-bold text-dark-900 group-hover:text-brand-600 transition-colors leading-tight pt-1">
                    {service.title}
                  </h4>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:text-brand-700 transition-colors group/link"
                >
                  Demander un devis
                  <div className="w-6 h-6 rounded-full bg-brand-100 group-hover/link:bg-brand-600 flex items-center justify-center transition-colors">
                    <ArrowRight className="w-3 h-3 text-brand-600 group-hover/link:text-white transition-colors transition-transform group-hover/link:translate-x-0.5" />
                  </div>
                </a>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4 text-sm">Votre besoin ne correspond à aucun de ces services ?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-700 transition-colors group"
          >
            Contactez-nous pour une solution sur-mesure
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;

import React from 'react';
import { PROJECTS_IMAGES } from '../constants';
import { MapPin, ArrowRight } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-brand-500"></div>
              <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Nos Réalisations</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark-900 leading-tight">
              L'excellence visible sur <br/>
              <span className="gradient-text-premium">chaque toit.</span>
            </h3>
          </div>
          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-dark-900 text-dark-900 font-bold hover:bg-dark-900 hover:text-white transition-all"
            >
              Demander un diagnostic
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {PROJECTS_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl hover:shadow-dark-900/20 cursor-pointer transition-all duration-500 hover:-translate-y-1 ${idx === 0 ? 'md:col-span-2 lg:col-span-1 h-[350px]' : 'h-[280px] lg:h-[320px]'}`}
            >
              {/* Category tag */}
              <div className="absolute top-4 left-4 z-20 glass rounded-lg px-3 py-1.5 text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                {img.tag}
              </div>

              {/* Image */}
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/95 via-dark-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex flex-col justify-end p-7">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <h4 className="text-white text-xl font-bold font-heading mb-2">{img.title}</h4>
                  <div className="flex items-center text-brand-400">
                    <MapPin className="w-3.5 h-3.5 mr-1.5" />
                    <span className="text-sm font-medium">{img.loc}</span>
                  </div>
                </div>
              </div>

              {/* Bottom permanent label */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-600 to-brand-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-dark-900 text-dark-900 font-bold w-full justify-center">
            Demander un diagnostic
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

import React from 'react';
import Button from './ui/Button';
import { CheckCircle, ChevronRight } from 'lucide-react';

const steps = [
  { num: "01", title: "Diagnostic Gratuit", desc: "Déplacement et inspection complète de votre toiture sous 48h, sans engagement." },
  { num: "02", title: "Devis Clair & Détaillé", desc: "Proposition transparente adaptée à votre budget, sans surprise ni frais cachés." },
  { num: "03", title: "Travaux Certifiés", desc: "Intervention sécurisée par nos équipes qualifiées, avec respect strict des délais." },
  { num: "04", title: "Garantie Décennale", desc: "Réception de chantier et remise de votre attestation de garantie 10 ans." },
];

const Process: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, #0f172a 1px, transparent 0)', backgroundSize: '28px 28px'}}></div>
      {/* Gradient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-100 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── Left: Steps ── */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-brand-500"></div>
              <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Notre Méthode</span>
            </div>

            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark-900 mb-4 leading-tight">
              Un processus simple,<br/>
              <span className="gradient-text-premium">une tranquillité absolue</span>
            </h3>
            <p className="text-gray-500 text-lg mb-12 leading-relaxed">
              Nous avons simplifié chaque étape pour vous offrir une expérience de rénovation sans stress.
            </p>

            <div className="space-y-0">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-5 group">
                  {/* Timeline column */}
                  <div className="flex flex-col items-center">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-dark-900 group-hover:bg-brand-600 text-white flex items-center justify-center text-sm font-extrabold transition-all duration-300 shadow-lg group-hover:shadow-brand-500/30">
                      {step.num}
                    </div>
                    {index !== steps.length - 1 && (
                      <div className="w-px flex-1 my-2 bg-gradient-to-b from-gray-200 to-transparent min-h-[2rem]"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className={`${index !== steps.length - 1 ? 'pb-8' : ''} flex-1`}>
                    <h4 className="text-lg font-bold text-dark-900 mb-1.5 group-hover:text-brand-600 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-gray-500 leading-relaxed text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a
                href="#contact"
                className="btn-premium inline-flex items-center gap-2 px-7 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5"
              >
                Lancer mon diagnostic gratuit
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ── Right: Image ── */}
          <div className="hidden lg:block relative">
            {/* Stack effect */}
            <div className="absolute inset-2 bg-brand-100 rounded-3xl transform rotate-2 translate-x-2 shadow-xl"></div>
            <div className="absolute inset-2 bg-gray-100 rounded-3xl transform -rotate-1 -translate-x-1 shadow-xl"></div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-dark-900/30">
              <img
                src="https://www.image-heberg.fr/files/17639376952333670434.jpg"
                alt="Inspection de toiture"
                className="w-full h-[540px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent"></div>
            </div>

            {/* Floating trust card */}
            <div className="float-anim absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-5 max-w-[240px]">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="font-bold text-dark-900 text-sm">Zéro stress</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Nous gérons les démarches administratives et les demandes de voirie pour vous.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;

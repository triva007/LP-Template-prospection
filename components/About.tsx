import React from 'react';
import { ABOUT_IMAGE, PHONE_NUMBER } from '../constants';
import Button from './ui/Button';
import { CheckCircle2, Trophy, Users, Shield, Star, Award, Phone } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── Image Section ── */}
          <div className="relative">
            {/* Decorative background shapes */}
            <div className="absolute -top-6 -left-6 w-48 h-48 rounded-3xl bg-brand-50 -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl bg-dark-900/5 -z-10"></div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-dark-900/20">
              <img
                src={ABOUT_IMAGE}
                alt="Notre équipe de couvreurs"
                className="w-full h-[540px] object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/70 via-dark-900/20 to-transparent"></div>

              {/* Bottom info band */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {['P', 'S', 'M'].map((initial, i) => (
                      <div key={i} className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold ${i === 0 ? 'bg-brand-600' : i === 1 ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                        {initial}
                      </div>
                    ))}
                  </div>
                  <div className="text-white">
                    <div className="text-xs text-white/70">Rejoignez</div>
                    <div className="text-sm font-semibold">+500 clients satisfaits</div>
                  </div>
                  <div className="ml-auto flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge: Experience */}
            <div className="float-anim absolute -top-4 -right-4 lg:-right-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-5">
              <div className="flex items-center gap-3">
                <div className="bg-brand-100 p-3 rounded-xl text-brand-600">
                  <Trophy className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-dark-900 leading-none">15+</div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-0.5">Années d'expertise</div>
                </div>
              </div>
            </div>

            {/* Floating badge: Certifications */}
            <div className="float-anim-delay absolute -bottom-6 left-6 bg-dark-900 rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="flex gap-2">
                <div className="bg-brand-600/20 border border-brand-500/30 rounded-lg px-2.5 py-1.5 text-center">
                  <div className="text-xs font-bold text-brand-400 whitespace-nowrap">RGE</div>
                  <div className="text-[9px] text-gray-500">Qualibat</div>
                </div>
                <div className="bg-brand-600/20 border border-brand-500/30 rounded-lg px-2.5 py-1.5 text-center">
                  <div className="text-xs font-bold text-brand-400 whitespace-nowrap">10 Ans</div>
                  <div className="text-[9px] text-gray-500">Décennale</div>
                </div>
              </div>
              <Shield className="w-5 h-5 text-brand-500" />
            </div>
          </div>

          {/* ── Content Section ── */}
          <div>
            {/* Section label */}
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-brand-500"></div>
              <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">Notre Entreprise</span>
            </div>

            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark-900 mb-6 leading-tight">
              Artisans Couvreurs <br/>
              <span className="relative inline-block">
                de Père en Fils
                <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 3 Q50 0 100 3 Q150 6 200 3" stroke="#f97316" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
            </h3>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Chez <span className="font-bold text-dark-900">Toiture Prestige</span>, nous considérons chaque toit comme une pièce unique. Notre entreprise familiale allie savoir-faire traditionnel et techniques modernes pour protéger votre patrimoine.
            </p>

            {/* Feature checklist */}
            <div className="space-y-5 mb-10">
              {[
                {
                  title: "Expertise Certifiée RGE",
                  desc: "Qualification Qualibat RGE pour vous faire bénéficier de toutes les aides financières disponibles.",
                  icon: <Award className="w-5 h-5 text-brand-600" />
                },
                {
                  title: "Transparence Totale",
                  desc: "Devis détaillés, photos avant/après à chaque étape et aucun frais caché.",
                  icon: <Shield className="w-5 h-5 text-brand-600" />
                },
                {
                  title: "Équipe Passionnée & Formée",
                  desc: "Des compagnons qualifiés formés en continu aux nouvelles normes et matériaux.",
                  icon: <Users className="w-5 h-5 text-brand-600" />
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-brand-50 transition-colors group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-brand-100 group-hover:bg-brand-200 flex items-center justify-center transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="btn-premium inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5"
              >
                Discuter de mon projet
              </a>
              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-gray-200 rounded-xl text-dark-900 font-semibold hover:border-brand-300 hover:bg-brand-50 transition-all"
              >
                <Phone className="w-4 h-4 text-brand-600" />
                {PHONE_NUMBER}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { IMG_BEFORE_AFTER } from '../constants';
import { ArrowRight, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

const BeforeAfter: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-dark-900 text-white overflow-hidden relative">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>
      {/* Glow */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-96 h-96 bg-brand-600/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── Left: Text Content ── */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/15 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-wider mb-7">
              <Sparkles className="w-3 h-3" />
              Transformation Garantie
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 leading-tight">
              Redonnez vie à votre <br/>
              <span className="gradient-text">toiture existante</span>
            </h2>

            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Pas besoin de tout changer ! Un nettoyage professionnel et un traitement hydrofuge peuvent prolonger la durée de vie de votre toit de <span className="text-white font-semibold">10 ans</span> tout en lui rendant son aspect neuf.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 bg-white/5 hover:bg-white/8 p-5 rounded-2xl border border-white/8 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-green-500/15 border border-green-500/20 flex items-center justify-center text-green-400 flex-shrink-0 group-hover:bg-green-500/25 transition-colors">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-white mb-0.5">Élimination Mousses & Lichens</div>
                  <div className="text-sm text-gray-400">Traitement en profondeur des racines pour un effet durable</div>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-white/5 hover:bg-white/8 p-5 rounded-2xl border border-white/8 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-brand-500/15 border border-brand-500/20 flex items-center justify-center text-brand-400 flex-shrink-0 group-hover:bg-brand-500/25 transition-colors">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-white mb-0.5">Protection Hydrofuge Longue Durée</div>
                  <div className="text-sm text-gray-400">Barrière invisible contre l'eau, la pollution et le gel</div>
                </div>
              </div>
            </div>

            <a
              href="#contact"
              className="btn-premium inline-flex items-center gap-2 px-7 py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-xl shadow-brand-500/25 transition-all hover:-translate-y-0.5"
            >
              Obtenir un diagnostic gratuit
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          {/* ── Right: Before/After Image ── */}
          <div className="relative group">
            {/* Glow effect behind image */}
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-600/30 to-purple-600/20 rounded-3xl opacity-40 blur-xl group-hover:opacity-60 transition-all duration-700"></div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <img
                src={IMG_BEFORE_AFTER}
                alt="Comparatif toiture avant après nettoyage"
                className="w-full h-auto object-cover"
              />

              {/* Labels Overlay */}
              <div className="absolute inset-0 flex">
                <div className="w-1/2 h-full relative border-r-2 border-white/40">
                  <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg backdrop-blur-sm flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-300"></div>
                    APRÈS
                  </div>
                </div>
                <div className="w-1/2 h-full relative">
                  <div className="absolute top-4 right-4 bg-red-600/80 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg backdrop-blur-sm">
                    AVANT
                  </div>
                  <div className="absolute bottom-4 right-4 glass rounded-lg text-white text-xs px-2.5 py-1.5">
                    Mousse & Lichens
                  </div>
                </div>
              </div>

              {/* Central divider */}
              <div className="absolute inset-y-0 left-1/2 w-0.5 bg-white/50 shadow-[0_0_20px_rgba(255,255,255,0.4)] flex items-center justify-center transform -translate-x-1/2">
                <div className="w-9 h-9 bg-white rounded-full shadow-xl flex items-center justify-center">
                  <div className="flex gap-0.5">
                    <ArrowRight className="w-3 h-3 text-dark-900 rotate-180" />
                    <ArrowRight className="w-3 h-3 text-dark-900" />
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-center text-xs text-gray-600 italic">
              Photo réelle d'un chantier réalisé dans les Yvelines (78)
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;

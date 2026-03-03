import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.12c-.22-.66-.35-1.36-.35-2.12s.13-1.46.35-2.12V7.04H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.96l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.04l3.66 2.84c.87-2.6 3.3-4.5 6.16-4.5z" fill="#EA4335"/>
  </svg>
);

const avatarColors = [
  'from-blue-500 to-indigo-600',
  'from-purple-500 to-violet-600',
  'from-emerald-500 to-teal-600',
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-dark-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px'}}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-600/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-brand-500"></div>
              <span className="text-brand-500 font-bold uppercase tracking-widest text-xs">Témoignages</span>
            </div>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 leading-tight">
              La satisfaction client est<br/>
              <span className="gradient-text">notre meilleure publicité</span>
            </h3>
          </div>

          {/* Google Rating Badge */}
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-4 backdrop-blur-sm flex-shrink-0">
            <GoogleLogo />
            <div className="w-px h-8 bg-white/10"></div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white leading-none">4.9</span>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-1">124 avis Google vérifiés</div>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review, index) => (
            <div
              key={index}
              className="card-lift relative bg-white/5 border border-white/8 rounded-2xl p-7 backdrop-blur-sm hover:bg-white/8 hover:border-white/15 transition-all duration-300 flex flex-col"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-20">
                <Quote className="w-10 h-10 text-brand-400 fill-brand-400" />
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-5">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-xs text-gray-500 ml-2">· il y a 2 semaines</span>
              </div>

              {/* Review text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-grow font-light italic">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-5 border-t border-white/8">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm bg-gradient-to-br ${avatarColors[index % avatarColors.length]}`}>
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{review.name}</div>
                    <div className="text-xs text-gray-500">{review.location}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-60">
                  <GoogleLogo />
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2.5 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-semibold rounded-full">Qualité</span>
                <span className="px-2.5 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-semibold rounded-full">Professionnalisme</span>
                {index % 2 === 0 && <span className="px-2.5 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-[10px] font-semibold rounded-full">Réactivité</span>}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all text-sm font-semibold"
          >
            <GoogleLogo />
            Voir tous les avis sur Google
          </a>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;

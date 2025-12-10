import React from 'react';
import { Star, CheckCircle, ShieldCheck } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import Button from './ui/Button';

// Google Logo SVG Component
const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.12c-.22-.66-.35-1.36-.35-2.12s.13-1.46.35-2.12V7.04H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.96l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.04l3.66 2.84c.87-2.6 3.3-4.5 6.16-4.5z" fill="#EA4335"/>
  </svg>
);

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-slate-50 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
                <h2 className="text-brand-600 font-bold tracking-wide uppercase text-sm mb-3">Témoignages Clients</h2>
                <h3 className="text-3xl md:text-4xl font-heading font-bold text-dark-900 mb-4">
                    La satisfaction garantie,<br/>prouvée par vos avis.
                </h3>
            </div>
            
            {/* Google Rating Badge */}
            <div className="bg-white px-6 py-4 rounded-xl shadow-md border border-gray-100 flex items-center gap-5 mt-8 md:mt-0">
                <GoogleLogo />
                <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-2xl text-dark-900">4.9</span>
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 font-medium">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        Avis vérifiés par Google
                    </div>
                </div>
            </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
              
              {/* Card Header: User Info */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg bg-gradient-to-br ${index === 0 ? 'from-blue-500 to-blue-600' : index === 1 ? 'from-purple-500 to-purple-600' : 'from-green-500 to-green-600'} shadow-lg`}>
                        {review.name.charAt(0)}
                    </div>
                    <div>
                        <div className="font-bold text-base text-dark-900">{review.name}</div>
                        <div className="text-xs text-gray-500 font-medium flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-brand-500" />
                            Client vérifié • {review.location}
                        </div>
                    </div>
                </div>
                <div className="opacity-50 grayscale">
                    <GoogleLogo />
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                 {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-base leading-relaxed mb-6 flex-grow italic">
                "{review.text}"
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-gray-50">
                  <span className="px-3 py-1 bg-green-50 text-green-700 text-[11px] font-bold uppercase tracking-wide rounded-full">Projet Réalisé</span>
                  <span className="px-3 py-1 bg-gray-50 text-gray-600 text-[11px] font-bold uppercase tracking-wide rounded-full">Recommandé</span>
              </div>

            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <Button variant="white" className="border border-gray-200 px-8 py-4 text-dark-900 hover:bg-gray-50">
                Lire les 124 avis sur Google
            </Button>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
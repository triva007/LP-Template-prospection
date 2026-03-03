import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants';
import { Plus, Minus, HelpCircle, ChevronRight } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-50 rounded-full blur-3xl opacity-60 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-brand-500"></div>
            <span className="text-brand-600 font-bold uppercase tracking-widest text-xs">FAQ</span>
            <div className="h-px w-8 bg-brand-500"></div>
          </div>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark-900 mb-4">
            Vos questions,<br/>nos réponses.
          </h3>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Tout ce que vous devez savoir avant de nous contacter.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                openIndex === index
                  ? 'bg-dark-900 shadow-xl shadow-dark-900/20'
                  : 'bg-gray-50 hover:bg-gray-100 border border-gray-100'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    openIndex === index ? 'bg-brand-600 text-white' : 'bg-white text-gray-500 shadow-sm'
                  }`}>
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <span className={`font-bold text-base md:text-lg leading-snug ${openIndex === index ? 'text-white' : 'text-dark-900'}`}>
                    {item.question}
                  </span>
                </div>
                <div className={`flex-shrink-0 ml-4 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                  openIndex === index ? 'bg-white/10 text-white rotate-0' : 'bg-white text-gray-400 shadow-sm'
                }`}>
                  {openIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>

              <div className={`transition-all duration-300 ease-in-out overflow-hidden ${
                openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6 pt-0">
                  <div className="ml-12 text-gray-300 leading-relaxed text-sm border-t border-white/10 pt-4">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 p-6 bg-brand-50 border border-brand-100 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-6 h-6 text-brand-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-dark-900">Vous avez une autre question ?</div>
              <div className="text-sm text-gray-500">Notre équipe vous répond en moins de 24h.</div>
            </div>
          </div>
          <a
            href="#contact"
            className="btn-premium flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl shadow-md shadow-brand-500/20 transition-all"
          >
            Nous contacter
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;

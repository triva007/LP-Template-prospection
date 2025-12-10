import React from 'react';
import { IMG_BEFORE_AFTER } from '../constants';
import { ArrowRight, CheckCircle2, TrendingUp, ThermometerSun } from 'lucide-react';
import Button from './ui/Button';

const BeforeAfter: React.FC = () => {
  return (
    <section className="py-32 bg-dark-900 text-white overflow-hidden relative">
        {/* Ambient Light */}
        <div className="absolute top-1/2 left-0 w-1/3 h-full bg-brand-600/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Text Content */}
            <div className="order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mb-8 border border-brand-500/20">
                    <TrendingUp className="w-3 h-3" />
                    Valorisation Immobilière
                </div>
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                    Une toiture comme neuve, <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">sans la remplacer.</span>
                </h2>
                <p className="text-gray-300 text-lg mb-10 leading-relaxed">
                    Le démoussage professionnel et l'application d'un hydrofuge ne sont pas qu'esthétiques. Ils prolongent la vie de vos tuiles de 10 ans et améliorent l'isolation thermique de votre maison.
                </p>

                <div className="space-y-6 mb-12">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 flex-shrink-0 border border-green-500/20">
                             <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="font-bold text-xl text-white mb-1">Gain Esthétique Immédiat</div>
                            <div className="text-gray-400">Votre maison retrouve son éclat du premier jour.</div>
                        </div>
                    </div>
                    <div className="flex gap-4">
                         <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 flex-shrink-0 border border-blue-500/20">
                             <ThermometerSun className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="font-bold text-xl text-white mb-1">Performance Thermique</div>
                            <div className="text-gray-400">Une tuile sèche et propre isole 30% mieux qu'une tuile humide.</div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Button href="#contact" className="w-full sm:w-auto">
                        Obtenir mon diagnostic gratuit
                    </Button>
                    <p className="text-xs text-gray-500 mt-4 sm:mt-0 sm:ml-4 flex items-center">
                        *Devis gratuit et sans engagement
                    </p>
                </div>
            </div>

            {/* Image Comparison Container */}
            <div className="order-1 lg:order-2 relative group">
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition duration-1000"></div>
                
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-dark-800">
                    <img 
                        src={IMG_BEFORE_AFTER} 
                        alt="Comparatif toiture avant après nettoyage" 
                        className="w-full h-auto object-cover transform scale-100 transition-transform duration-[2s]"
                    />
                    
                    {/* Overlay Labels */}
                    <div className="absolute inset-0 flex pointer-events-none">
                        {/* Right side = Dirty/Before (based on image analysis in prompt) */}
                        <div className="w-1/2 h-full relative">
                            {/* Empty for layout, text is below */}
                        </div>
                        <div className="w-1/2 h-full relative bg-black/10">
                             {/* Empty for layout */}
                        </div>
                    </div>

                    {/* Interactive-looking slider line (Cosmetic) */}
                    <div className="absolute inset-y-0 left-1/2 w-1 bg-white/80 shadow-[0_0_20px_rgba(255,255,255,0.8)] flex items-center justify-center transform -translate-x-1/2 group-hover:scale-y-105 transition-transform">
                        <div className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center cursor-ew-resize">
                            <div className="flex gap-1">
                                <ArrowRight className="w-3 h-3 text-brand-600 rotate-180" />
                                <ArrowRight className="w-3 h-3 text-brand-600" />
                            </div>
                        </div>
                    </div>

                    {/* Floating Labels */}
                    <div className="absolute top-6 right-6">
                        <span className="bg-red-500/90 backdrop-blur-md text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-lg border border-red-400/50">
                            AVANT
                        </span>
                    </div>
                    <div className="absolute top-6 left-6">
                        <span className="bg-green-500/90 backdrop-blur-md text-white px-4 py-1.5 rounded-lg text-sm font-bold shadow-lg border border-green-400/50">
                            APRÈS
                        </span>
                    </div>

                    {/* Bottom Legend */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-6 pt-12 flex justify-between items-end">
                        <div className="text-xs font-medium text-green-300 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Hydrofuge appliqué
                        </div>
                        <div className="text-xs font-medium text-red-300 flex items-center gap-1">
                            Mousses incrustées
                        </div>
                    </div>
                </div>
                
                <p className="mt-4 text-center text-sm text-gray-500 italic">
                    Glissez pour voir la transformation complète
                </p>
            </div>

        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
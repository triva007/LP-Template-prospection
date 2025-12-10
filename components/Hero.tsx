import React, { useState } from 'react';
import Button from './ui/Button';
import { Star, MapPin, ChevronRight, Award, CheckCircle, Clock, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  
  const TARGET_EMAIL = "aaron@triva-media.com";

  const handleMiniFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    
    try {
        const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: "POST",
          body: formData,
          headers: {
              'Accept': 'application/json'
          }
        });
  
        if (response.ok) {
            setFormStatus('success');
            (e.target as HTMLFormElement).reset();
        } else {
          setFormStatus('idle');
          alert("Une erreur est survenue. Veuillez réessayer.");
        }
      } catch (error) {
        console.error(error);
        setFormStatus('idle');
      }
  };

  return (
    <div id="home" className="relative bg-slate-900 pt-24 pb-12 lg:pt-0 lg:pb-0 overflow-hidden lg:h-[90vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          src="https://www.image-heberg.fr/files/17639376703552568261.jpg"
          alt="Couvreur professionnel sur un toit"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/20"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl">
            {/* Trust Badge - Top */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-900/40 backdrop-blur-sm text-orange-50 text-xs font-bold uppercase tracking-wider mb-8 shadow-lg">
              <span className="flex items-center gap-1 text-yellow-400">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-400"></span>
              <span>Artisan Certifié Île-de-France</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-[1.1] mb-6 drop-shadow-xl">
              Toiture Étanche & Isolée. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">
                Garantie 10 Ans.
              </span>
            </h1>
            
            <p className="mt-4 text-lg md:text-xl text-gray-200 mb-8 leading-relaxed max-w-lg font-light">
              Rénovation, isolation et étanchéité par des artisans experts. Protégez votre maison durablement avec notre garantie décennale incluse.
            </p>

            {/* Trust Badges - Prominent */}
            <div className="flex flex-wrap gap-4 mb-10">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10">
                   <ShieldCheck className="w-5 h-5 text-green-400" />
                   <span className="text-sm font-bold text-white">Garantie Décennale</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/10">
                   <Award className="w-5 h-5 text-orange-400" />
                   <span className="text-sm font-bold text-white">Certifié RGE Qualibat</span>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="#contact" className="text-lg px-8 py-4 shadow-xl shadow-orange-600/20 bg-orange-600 hover:bg-orange-500 text-white border-transparent transform hover:-translate-y-1 transition-all duration-300">
                Obtenir mon devis gratuit
              </Button>
              <Button variant="outline" href="#projects" className="text-white border-white/30 hover:bg-white hover:text-slate-900 text-lg px-8 py-4 backdrop-blur-sm">
                Voir nos réalisations
              </Button>
            </div>
          </div>

          {/* Right Side - Optimized Form */}
          <div className="hidden lg:block relative z-20">
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm ml-auto relative overflow-hidden border border-gray-100 min-h-[440px]">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -mr-4 -mt-4 opacity-50"></div>
                  
                  {formStatus === 'success' ? (
                     <div className="absolute inset-0 z-30 bg-white flex flex-col items-center justify-center text-center p-6 animate-fadeIn">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">Demande reçue !</h4>
                        <p className="text-sm text-gray-500 mb-6">
                            Merci. Un expert va étudier votre projet et vous recontacter sous 24h ouvrées.
                        </p>
                        <button 
                            onClick={() => setFormStatus('idle')}
                            className="text-orange-600 font-bold text-sm hover:underline"
                        >
                            Nouvelle estimation
                        </button>
                     </div>
                  ) : (
                    <div className="relative">
                        <div className="mb-6">
                            <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-[10px] uppercase font-bold tracking-wide rounded-full mb-3">Réponse rapide garantie</span>
                            <h3 className="text-2xl font-heading font-bold text-slate-900 leading-tight">Estimez vos travaux</h3>
                            <p className="text-gray-500 text-sm mt-1">Gratuit, sans engagement et immédiat.</p>
                        </div>
                        
                        <form onSubmit={handleMiniFormSubmit} className="space-y-4">
                            <input type="hidden" name="_subject" value="Nouvelle Estimation (Toiture Prestige)" />
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_template" value="table" />

                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Je souhaite</label>
                                <div className="relative">
                                    <select name="Type_de_Projet" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 font-semibold focus:ring-2 focus:ring-orange-500 outline-none transition-all appearance-none cursor-pointer text-sm">
                                        <option value="Rénovation">Rénover ma toiture</option>
                                        <option value="Fuite">Réparer une fuite (Urgence)</option>
                                        <option value="Nettoyage">Nettoyer / Démousser</option>
                                        <option value="Isolation">Isoler mes combles</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                                        <ChevronRight className="w-4 h-4 rotate-90" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Code Postal</label>
                                <div className="relative">
                                    <input type="text" name="Code_Postal" placeholder="78000" required className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all text-sm font-semibold text-gray-900" />
                                    <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Surface (m²)</label>
                                    <input type="number" name="Surface_m2" placeholder="Ex: 80" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all text-sm font-semibold" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1 uppercase tracking-wide">Téléphone</label>
                                    <input type="tel" name="Téléphone" required placeholder="06..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all text-sm font-semibold" />
                                </div>
                            </div>

                            <button type="submit" disabled={formStatus === 'loading'} className="w-full mt-2 inline-flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-lg text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed">
                                {formStatus === 'loading' ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    "Obtenir mon estimation"
                                )}
                            </button>
                            
                            <div className="text-[10px] text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                                <ShieldCheck className="w-3 h-3" /> Données 100% sécurisées
                            </div>
                        </form>
                    </div>
                  )}
              </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
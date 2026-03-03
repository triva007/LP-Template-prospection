import React, { useState } from 'react';
import Button from './ui/Button';
import { Star, MapPin, ChevronRight, Award, CheckCircle, Clock, Loader2, CheckCircle2, Shield, Phone, ArrowDown } from 'lucide-react';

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
        headers: { 'Accept': 'application/json' }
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
    <div id="home" className="relative bg-dark-900 pt-28 pb-0 lg:pt-0 overflow-hidden lg:min-h-screen flex flex-col">
      {/* Background Image with premium overlay */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover"
          src="https://www.image-heberg.fr/files/17639376703552568261.jpg"
          alt="Couvreur professionnel sur un toit"
        />
        {/* Multi-layer gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/98 via-dark-900/80 to-dark-900/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-dark-900/60"></div>
        {/* Subtle vignette */}
        <div className="absolute inset-0" style={{background: 'radial-gradient(ellipse at center, transparent 40%, rgba(15,23,42,0.7) 100%)'}}></div>
      </div>

      {/* Decorative floating elements */}
      <div className="absolute top-1/3 right-[10%] w-64 h-64 rounded-full bg-brand-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 left-[5%] w-48 h-48 rounded-full bg-brand-600/5 blur-3xl pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center w-full">

          {/* ── Left: Text Content ── */}
          <div className="max-w-2xl">

            {/* Top badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-white/15 text-white/90 text-sm font-semibold mb-8 shadow-lg">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="w-px h-4 bg-white/20"></div>
              <span>4.9/5 · 124 avis vérifiés</span>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-heading font-extrabold text-white leading-[1.08] mb-6 tracking-tight">
              Votre Toiture,
              <br />
              <span className="gradient-text">Notre Excellence.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300/90 mb-10 leading-relaxed max-w-xl">
              Artisans couvreurs certifiés en Île-de-France. Nous protégeons votre patrimoine avec des matériaux nobles, un savoir-faire de 15 ans et une <span className="text-white font-semibold">garantie décennale</span>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="btn-premium inline-flex items-center justify-center gap-2 px-7 py-4 bg-brand-600 hover:bg-brand-700 text-white text-base font-bold rounded-xl shadow-2xl shadow-brand-500/30 transition-all hover:-translate-y-1 hover:shadow-brand-500/50 glow-orange-sm"
              >
                Devis Gratuit sous 24h
                <ChevronRight className="w-5 h-5" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-white border border-white/20 hover:border-white/50 hover:bg-white/10 text-base font-semibold backdrop-blur-sm transition-all"
              >
                Voir nos réalisations
              </a>
            </div>

            {/* Trust guarantees */}
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-white/85 text-sm font-medium">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                  <Award className="w-4 h-4 text-brand-400" />
                </div>
                Certifié RGE Qualibat
              </div>
              <div className="flex items-center gap-2 text-white/85 text-sm font-medium">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-brand-400" />
                </div>
                Garantie Décennale
              </div>
              <div className="flex items-center gap-2 text-white/85 text-sm font-medium">
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-brand-400" />
                </div>
                Urgences 7j/7
              </div>
            </div>

            {/* Phone */}
            <div className="mt-8 pt-6 border-t border-white/10 hidden sm:flex items-center gap-4">
              <a
                href="tel:0123456789"
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-brand-600 group-hover:border-brand-600 transition-all">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Urgence toiture ?</div>
                  <div className="text-white font-bold text-lg leading-none">01 23 45 67 89</div>
                </div>
              </a>
              <div className="w-px h-10 bg-white/10"></div>
              <div className="text-xs text-gray-400 leading-tight">
                Disponible<br />
                <span className="text-white font-semibold">7j/7 · 24h/24</span>
              </div>
            </div>
          </div>

          {/* ── Right: Estimation Form ── */}
          <div className="hidden lg:block relative">
            {/* Decorative glow behind card */}
            <div className="absolute -inset-4 bg-brand-500/10 blur-2xl rounded-3xl pointer-events-none"></div>

            <div className="relative bg-white rounded-3xl shadow-2xl shadow-dark-900/50 overflow-hidden border border-gray-100/80 min-h-[460px]">
              {/* Gradient top accent */}
              <div className="h-1.5 w-full shimmer-badge"></div>

              {formStatus === 'success' ? (
                <div className="p-10 flex flex-col items-center justify-center text-center min-h-[430px]">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-5 text-green-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-dark-900 mb-3">Demande reçue !</h4>
                  <p className="text-gray-500 text-sm mb-6 max-w-xs">
                    Un artisan va étudier votre estimation et vous recontacter très rapidement.
                  </p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="text-brand-600 font-bold text-sm hover:underline"
                  >
                    Nouvelle estimation →
                  </button>
                </div>
              ) : (
                <div className="p-8">
                  {/* Form header */}
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 border border-green-200 text-green-700 text-xs font-bold rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                        Réponse garantie sous 24h
                      </span>
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-dark-900 leading-tight">
                      Estimez votre projet
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">Gratuit · Sans engagement · Confidentiel</p>
                  </div>

                  <form onSubmit={handleMiniFormSubmit} className="space-y-4">
                    <input type="hidden" name="_subject" value="Nouvelle Estimation (Toiture Prestige)" />
                    <input type="hidden" name="_captcha" value="false" />
                    <input type="hidden" name="_template" value="table" />

                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                        Je souhaite
                      </label>
                      <div className="relative">
                        <select
                          name="Type_de_Projet"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer font-medium text-sm hover:border-gray-300"
                        >
                          <option value="Rénovation">Rénover ma toiture</option>
                          <option value="Fuite">Réparer une fuite</option>
                          <option value="Nettoyage">Nettoyer ma toiture</option>
                          <option value="Isolation">Isoler mes combles</option>
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
                          <ChevronRight className="w-4 h-4 rotate-90" />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                        Code Postal
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="Code_Postal"
                          placeholder="78000"
                          required
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm font-medium hover:border-gray-300"
                        />
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                          Surface (m²)
                        </label>
                        <input
                          type="number"
                          name="Surface_m2"
                          placeholder="Ex: 80"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm hover:border-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                          Téléphone
                        </label>
                        <input
                          type="tel"
                          name="Téléphone"
                          required
                          placeholder="06..."
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm hover:border-gray-300"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === 'loading'}
                      className="btn-premium w-full mt-1 inline-flex items-center justify-center px-6 py-3.5 text-base font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 shadow-lg shadow-brand-500/25 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {formStatus === 'loading' ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>Voir mon estimation gratuite<ChevronRight className="w-4 h-4 ml-1" /></>
                      )}
                    </button>

                    {/* Trust footer */}
                    <div className="flex items-center justify-center gap-4 pt-3 border-t border-gray-100 text-[11px] text-gray-400">
                      <div className="flex items-center gap-1">
                        <Shield className="w-3 h-3 text-green-500" />
                        <span>Données sécurisées</span>
                      </div>
                      <div className="w-px h-3 bg-gray-200"></div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        <span>Sans engagement</span>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Floating trust badge */}
            <div className="float-anim absolute -bottom-5 -left-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 flex items-center gap-3 max-w-[200px]">
              <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-brand-600" />
              </div>
              <div>
                <div className="text-xs font-bold text-dark-900">RGE Qualibat</div>
                <div className="text-[10px] text-gray-500">Artisan certifié</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8 hidden lg:flex">
        <a href="#stats" className="flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors group">
          <span className="text-xs uppercase tracking-widest font-medium">Découvrir</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </div>
  );
};

export default Hero;

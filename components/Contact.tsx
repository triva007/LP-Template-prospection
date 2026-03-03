import React, { useState } from 'react';
import { Phone, CheckCircle2, Clock, Calendar, Send, Loader2, AlertCircle, Shield, Star, Award } from 'lucide-react';
import { PHONE_NUMBER, IMG_WORKER_KNEELING } from '../constants';

const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const TARGET_EMAIL = "aaron@triva-media.com";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        setStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background: dark top half, light bottom half */}
      <div className="absolute top-0 left-0 w-full h-2/3 bg-dark-900 z-0"></div>
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gray-50 z-0"></div>
      {/* Background grid pattern */}
      <div className="absolute top-0 left-0 w-full h-2/3 opacity-[0.03] z-0" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="h-px w-8 bg-brand-500"></div>
            <span className="text-brand-500 font-bold uppercase tracking-widest text-xs">Contactez-nous</span>
            <div className="h-px w-8 bg-brand-500"></div>
          </div>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
            Votre projet commence ici
          </h3>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-lg">
            Remplissez le formulaire pour obtenir votre diagnostic gratuit. Réponse garantie sous 24h ouvrées.
          </p>
        </div>

        {/* Contact Card */}
        <div className="bg-white rounded-3xl shadow-2xl shadow-dark-900/40 overflow-hidden flex flex-col lg:flex-row">

          {/* ── Left Column: Why Choose Us ── */}
          <div className="lg:w-5/12 relative overflow-hidden">
            {/* Background image with overlay */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${IMG_WORKER_KNEELING})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-br from-dark-900/95 via-dark-900/90 to-brand-900/80"></div>

            {/* Left accent line */}
            <div className="absolute top-0 left-0 w-1 h-full shimmer-badge"></div>

            <div className="relative z-10 p-10 lg:p-12 flex flex-col h-full justify-between">
              <div>
                <h4 className="text-2xl font-bold text-white mb-8 font-heading">Pourquoi nous choisir ?</h4>

                <ul className="space-y-7">
                  {[
                    { icon: <Clock className="w-5 h-5" />, title: "Réactivité 24/7", desc: "Intervention rapide en cas d'urgence fuite, 7 jours sur 7." },
                    { icon: <CheckCircle2 className="w-5 h-5" />, title: "Devis Clair & Gratuit", desc: "Prix ferme, transparent, sans surprise. Valable 30 jours." },
                    { icon: <Calendar className="w-5 h-5" />, title: "Planning Respecté", desc: "Nous tenons nos engagements de délais et de qualité." },
                    { icon: <Shield className="w-5 h-5" />, title: "Garantie Décennale", desc: "Assurance professionnelle et garantie 10 ans sur tous travaux." },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 group">
                      <div className="p-2.5 bg-white/10 group-hover:bg-brand-600 rounded-xl flex-shrink-0 transition-colors duration-300">
                        <div className="text-brand-400 group-hover:text-white transition-colors">{item.icon}</div>
                      </div>
                      <div>
                        <div className="font-bold text-white text-base mb-1">{item.title}</div>
                        <div className="text-gray-400 text-sm leading-relaxed">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Phone + Rating */}
              <div className="mt-12">
                <div className="flex items-center gap-2 mb-5">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <span className="text-white font-bold text-sm">4.9/5</span>
                  <span className="text-gray-500 text-xs">· 124 avis Google</span>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <p className="text-gray-400 mb-2 text-xs uppercase tracking-wider font-semibold">Besoin d'aide immédiate ?</p>
                  <a
                    href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 text-2xl font-bold text-white hover:text-brand-400 transition-colors"
                  >
                    <div className="p-2.5 bg-brand-600 rounded-xl">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Column: Form ── */}
          <div className="lg:w-7/12 p-8 lg:p-12 bg-white relative">

            {/* Certifications bar */}
            <div className="flex flex-wrap items-center gap-4 p-4 bg-brand-50 border border-brand-100 rounded-xl mb-8">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-brand-600" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wide">RGE Qualibat</span>
              </div>
              <div className="w-px h-4 bg-brand-200"></div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-brand-600" />
                <span className="text-xs font-bold text-brand-700 uppercase tracking-wide">Décennale</span>
              </div>
              <div className="ml-auto">
                <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-green-100 border border-green-200 text-green-700 text-[10px] font-bold rounded-full">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                  Réponse sous 24h
                </div>
              </div>
            </div>

            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center py-16 px-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h4 className="text-2xl font-bold text-dark-900 mb-3">Message envoyé !</h4>
                <p className="text-gray-500 mb-8 max-w-sm text-sm leading-relaxed">
                  Merci de nous avoir contactés. Notre équipe va étudier votre demande et reviendra vers vous sous 24h.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-brand-600 font-bold hover:underline text-sm"
                >
                  Envoyer un autre message →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="_subject" value="Nouveau Contact (Toiture Prestige)" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                      Nom complet <span className="text-brand-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="Nom_Complet"
                      id="name"
                      required
                      placeholder="Jean Dupont"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm hover:border-gray-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                      Téléphone <span className="text-brand-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="Téléphone"
                      id="phone"
                      required
                      placeholder="06 12 34 56 78"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm hover:border-gray-300"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                    Email <span className="text-gray-400 font-normal">(Optionnel)</span>
                  </label>
                  <input
                    type="email"
                    name="Email"
                    id="email"
                    placeholder="jean.dupont@email.com"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm hover:border-gray-300"
                  />
                </div>

                <div>
                  <label htmlFor="project" className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                    Type de projet
                  </label>
                  <select
                    name="Type_de_Projet"
                    id="project"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all text-sm hover:border-gray-300"
                  >
                    <option value="Rénovation Toiture">Rénovation Toiture</option>
                    <option value="Fuite / Urgence">Fuite / Urgence</option>
                    <option value="Isolation Combles">Isolation Combles</option>
                    <option value="Nettoyage / Démoussage">Nettoyage / Démoussage</option>
                    <option value="Zinguerie">Zinguerie (Gouttières)</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">
                    Détails du projet
                  </label>
                  <textarea
                    name="Message"
                    id="message"
                    rows={4}
                    placeholder="Décrivez votre projet en quelques mots..."
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all resize-none text-sm hover:border-gray-300"
                  ></textarea>
                </div>

                {status === 'error' && (
                  <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    Une erreur est survenue. Vous pouvez nous joindre directement par téléphone.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-premium w-full inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 shadow-xl shadow-brand-500/25 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Demander mon devis gratuit
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-5 pt-2 text-[11px] text-gray-400">
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3 text-green-500" />
                    Données sécurisées
                  </div>
                  <div className="w-px h-3 bg-gray-200"></div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                    Sans engagement
                  </div>
                  <div className="w-px h-3 bg-gray-200"></div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-brand-500" />
                    Réponse sous 24h
                  </div>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

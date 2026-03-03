import React, { useEffect, useRef, useState } from 'react';
import { Hammer, Clock, ThumbsUp, Shield } from 'lucide-react';

const statsData = [
  { value: "500+", label: "Chantiers réalisés", icon: <Hammer className="w-6 h-6" />, color: "text-brand-400" },
  { value: "15 Ans", label: "D'expérience", icon: <Clock className="w-6 h-6" />, color: "text-brand-400" },
  { value: "100%", label: "Clients satisfaits", icon: <ThumbsUp className="w-6 h-6" />, color: "text-brand-400" },
  { value: "10 Ans", label: "Garantie décennale", icon: <Shield className="w-6 h-6" />, color: "text-brand-400" },
];

const Stats: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="stats" ref={ref} className="relative z-20 bg-white">
      {/* Premium stats band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-0">
        <div className={`relative overflow-hidden rounded-none lg:rounded-3xl lg:-mt-16 shadow-2xl shadow-dark-900/30 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-slate-800"></div>
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px'}}></div>
          {/* Orange accent line on top */}
          <div className="absolute top-0 left-0 right-0 h-1 shimmer-badge"></div>

          <div className="relative grid grid-cols-2 md:grid-cols-4">
            {statsData.map((stat, index) => (
              <div
                key={index}
                className={`stat-card relative p-8 md:p-10 text-center cursor-default group border-r border-b md:border-b-0 border-white/5 last:border-r-0 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: isVisible ? `${index * 120}ms` : '0ms' }}
              >
                {/* Hover glow background */}
                <div className="absolute inset-0 bg-brand-500/0 group-hover:bg-brand-500/5 transition-colors duration-300"></div>

                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-300 group-hover:scale-110 ${index % 2 === 0 ? 'bg-brand-600/20 border border-brand-500/30' : 'bg-brand-600/20 border border-brand-500/30'}`}>
                  <div className="text-brand-400">
                    {stat.icon}
                  </div>
                </div>

                {/* Value */}
                <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-2 font-heading tracking-tight group-hover:text-brand-400 transition-colors duration-300">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider group-hover:text-gray-300 transition-colors duration-300">
                  {stat.label}
                </div>

                {/* Bottom accent on hover */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-12 bg-brand-500 rounded-full transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;

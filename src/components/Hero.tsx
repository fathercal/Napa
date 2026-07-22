import React from 'react';
import { Wine, Flame, Sparkles, MapPin, ArrowRight, Award, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onVisitStoreClick: () => void;
  onOpenAISommelier: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onVisitStoreClick,
  onOpenAISommelier,
}) => {
  return (
    <section className="relative min-h-[85vh] bg-[#1A1A1A] text-[#F8F3EA] overflow-hidden flex items-center justify-center py-20 px-4 sm:px-8 border-b border-[#C9A45C]/30">
      {/* Background Image with Gradient Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=2000"
          alt="Napa Valley Vineyard & Wine Bar"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24150F] via-[#24150F]/80 to-[#1A1A1A]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#1A1A1A_100%)] opacity-80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Top Location Badge */}
        <div className="inline-flex items-center gap-2 bg-[#4A1018]/80 border border-[#C9A45C]/50 px-4 py-1.5 rounded-full text-xs sm:text-sm text-[#C9A45C] font-sans tracking-widest uppercase shadow-xl backdrop-blur-md animate-fadeIn">
          <MapPin className="w-4 h-4 text-[#C9A45C]" />
          <span>161 Silverado Trail • Napa, California</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F8F3EA] leading-[1.1] max-w-4xl mx-auto">
          Discover Napa Valley’s Finest <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F8F3EA] via-[#C9A45C] to-[#E6CA85]">
            Wines & Premium Cigars
          </span>
        </h1>

        {/* Subheadline */}
        <p className="font-sans text-base sm:text-lg text-[#F8F3EA]/80 max-w-2xl mx-auto font-light leading-relaxed">
          Curated rare vintages, hand-rolled cigars, Spanish cedar humidors, and bespoke luxury accessories for those who appreciate exceptional craftsmanship and local Napa heritage.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-4 px-8 rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl cursor-pointer group"
          >
            <span>Explore Fine Collections</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenAISommelier}
            className="w-full sm:w-auto bg-[#4A1018] hover:bg-[#681823] text-[#F8F3EA] border border-[#C9A45C]/50 py-4 px-8 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-xl"
          >
            <Sparkles className="w-4 h-4 text-[#C9A45C]" />
            <span>AI Sommelier & Tobacconist</span>
          </button>

          <button
            onClick={onVisitStoreClick}
            className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-[#F8F3EA] border border-[#F8F3EA]/30 hover:border-[#F8F3EA] py-4 px-8 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
          >
            <span>Visit Silverado Boutique</span>
          </button>
        </div>

        {/* Key Features Bar */}
        <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[#C9A45C]/20 text-xs font-sans max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-[#F8F3EA]/80">
            <Award className="w-4 h-4 text-[#C9A45C] shrink-0" />
            <span>98+ Rated Vintages</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[#F8F3EA]/80">
            <Flame className="w-4 h-4 text-[#C9A45C] shrink-0" />
            <span>Spanish Cedar Humidor</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[#F8F3EA]/80">
            <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0" />
            <span>100% Authentic Guarantee</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[#F8F3EA]/80">
            <Wine className="w-4 h-4 text-[#C9A45C] shrink-0" />
            <span>Private Lounge Patio</span>
          </div>
        </div>
      </div>
    </section>
  );
};

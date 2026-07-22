import React from 'react';
import { REVIEWS } from '../data/catalog';
import { Wine, Flame, Award, ShieldCheck, MapPin, Star, HeartHandshake } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-16 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-sans tracking-[0.25em] text-[#C9A45C] uppercase font-bold">
          Our Heritage & Craftsmanship
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA] leading-tight">
          Napa Valley’s Premier Wine & Cigar Sanctuary
        </h1>
        <div className="w-16 h-0.5 bg-[#C9A45C] mx-auto" />
        <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
          Founded in the heart of Napa Valley at 161 Silverado Trail, our boutique was born out of a passion for connecting connoisseurs with legendary vintages, artisanal tobaccos, and unforgettable hospitality.
        </p>
      </div>

      {/* Story Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative rounded-2xl overflow-hidden border border-[#C9A45C]/30 bg-[#24150F] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200"
            alt="Napa Valley Cellar & Cigar Lounge"
            className="w-full h-[450px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24150F] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 right-6 bg-[#1A1A1A]/90 backdrop-blur-md p-4 rounded-xl border border-[#C9A45C]/40 text-xs">
            <span className="text-[#C9A45C] font-bold block mb-0.5">161 Silverado Trail Boutique</span>
            <span className="text-[#F8F3EA]/80">Featuring custom climate cellaring and walk-in Spanish cedar humidor.</span>
          </div>
        </div>

        <div className="space-y-6 font-sans text-xs sm:text-sm text-[#F8F3EA]/80 leading-relaxed">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F3EA]">
            Where Napa Terroir Meets Master Tobacco Blending
          </h2>

          <p>
            The Silverado Trail has long been home to some of North America’s most revered winemaking estates. At Napa Valley Wine & Cigar, we honor that history by offering a curated catalog that pairs the richness of Oakville Cabernet and Rutherford benchland reds with hand-rolled cigars from Cuba, Nicaragua, and the Dominican Republic.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-[#1A1A1A] p-4 rounded-xl border border-[#C9A45C]/20 space-y-1">
              <Wine className="w-5 h-5 text-[#C9A45C]" />
              <span className="font-serif font-bold text-sm text-[#F8F3EA] block">Strict Storage Controls</span>
              <p className="text-[11px] text-[#F8F3EA]/70">Wines cellared at 55°F; cigars kept at 70°F and 70% humidity.</p>
            </div>

            <div className="bg-[#1A1A1A] p-4 rounded-xl border border-[#C9A45C]/20 space-y-1">
              <Flame className="w-5 h-5 text-[#C9A45C]" />
              <span className="font-serif font-bold text-sm text-[#F8F3EA] block">Master Tobacconist</span>
              <p className="text-[11px] text-[#F8F3EA]/70">Personal tasting and pairing consultations for beginners and collectors alike.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Testimonials / Reviews */}
      <div className="space-y-8 bg-[#1A1A1A] border border-[#C9A45C]/30 rounded-2xl p-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#C9A45C] uppercase tracking-widest">
            Guest Testimonials
          </span>
          <h3 className="font-serif text-3xl font-bold text-[#F8F3EA]">
            Loved By Napa Locals & Global Visitors
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          {REVIEWS.map((rev) => (
            <div key={rev.id} className="bg-[#24150F] p-5 rounded-xl border border-[#C9A45C]/20 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-[#C9A45C]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#C9A45C]" />
                  ))}
                </div>
                <span className="text-[10px] text-[#F8F3EA]/50">{rev.date}</span>
              </div>

              <h4 className="font-serif font-bold text-sm text-[#F8F3EA]">"{rev.title}"</h4>
              <p className="text-xs text-[#F8F3EA]/80 leading-relaxed italic">"{rev.comment}"</p>

              <div className="pt-2 border-t border-[#C9A45C]/15 flex items-center justify-between text-[11px] text-[#C9A45C]">
                <span className="font-semibold">{rev.author} ({rev.location})</span>
                <span className="text-[#2E6F40] font-bold">Verified Purchaser</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

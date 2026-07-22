import React from 'react';
import { Award, Compass, HeartHandshake, MapPin, Sparkles } from 'lucide-react';

interface BrandExperienceProps {
  onVisitStoreClick: () => void;
  onOpenAISommelier: () => void;
}

export const BrandExperience: React.FC<BrandExperienceProps> = ({
  onVisitStoreClick,
  onOpenAISommelier,
}) => {
  const pillars = [
    {
      icon: Award,
      title: 'Expertly Curated Selections',
      desc: 'Hand-picked rare vintages from legendary Oakville, Rutherford, and Stags Leap wineries alongside 90+ rated long-filler cigars stored at precise 70°F / 70% humidity.',
    },
    {
      icon: HeartHandshake,
      title: 'Personalized Sommelier Guidance',
      desc: 'Whether visiting our Silverado Trail lounge or using our digital AI Concierge, receive tailored recommendations based on your unique taste profile and budget.',
    },
    {
      icon: Compass,
      title: 'Shaded Tasting Lounge Patio',
      desc: 'Unwind on our private garden patio in Napa Valley. Enjoy a freshly poured Cabernet alongside an artisanal cigar while soaking in the Silverado Trail vineyard ambiance.',
    },
    {
      icon: MapPin,
      title: 'Napa Valley Local Heritage',
      desc: 'Conveniently located at 161 Silverado Trail in Napa, CA. We bridge local wine country heritage with global luxury lifestyle standards.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-8 bg-[#1A1A1A] text-[#F8F3EA] border-t border-b border-[#C9A45C]/30 relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#4A1018]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#C9A45C]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Title */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs font-sans tracking-[0.25em] text-[#C9A45C] uppercase font-bold">
            The Napa Valley Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA] leading-tight">
            More Than A Store. <br className="hidden sm:inline" />
            <span className="text-[#C9A45C]">A Napa Valley Experience.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#F8F3EA]/70 font-sans leading-relaxed">
            We believe that exceptional wines and fine cigars are meant to be celebrated together. Our boutique offers a sanctuary for collectors, enthusiasts, and Napa Valley visitors.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#24150F] border border-[#C9A45C]/20 hover:border-[#C9A45C] rounded-2xl p-6 space-y-4 transition-all duration-300 shadow-xl hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-[#4A1018] border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#F8F3EA]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#F8F3EA]/70 font-sans leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Store Location Callout Banner */}
        <div className="bg-[#24150F] border border-[#C9A45C]/50 rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-[#C9A45C] text-xs font-bold uppercase tracking-widest">
              <MapPin className="w-4 h-4" />
              <span>161 Silverado Trail • Napa, CA 94559</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F8F3EA]">
              Visiting Napa Valley? Stop By Our Boutique.
            </h3>
            <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
              Experience our walk-in Spanish cedar humidor, climate-controlled rare wine cellar, and outdoor tasting patio right on Silverado Trail.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
            <button
              onClick={onVisitStoreClick}
              className="bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md text-center"
            >
              Get Store Hours & Directions
            </button>
            <button
              onClick={onOpenAISommelier}
              className="bg-[#4A1018] hover:bg-[#681823] text-[#F8F3EA] border border-[#C9A45C]/50 py-3.5 px-6 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#C9A45C]" />
              <span>Ask AI Concierge</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Wine, Flame, Gift, PackageCheck, ArrowUpRight } from 'lucide-react';

interface FeaturedCollectionsProps {
  setActiveTab: (tab: string) => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({ setActiveTab }) => {
  const collections = [
    {
      id: 'wine',
      title: 'Premium Napa Wines',
      subtitle: 'Opus One, Caymus, Stag\'s Leap & Rare Vintage Allocations',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000',
      icon: Wine,
      badge: 'Fine Wine Collection',
    },
    {
      id: 'cigars',
      title: 'Luxury Cigars',
      subtitle: 'Davidoff, Padrón 1926, OpusX, Cohiba & Liga Privada',
      image: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&q=80&w=1000',
      icon: Flame,
      badge: 'Walk-In Cedar Humidor',
    },
    {
      id: 'accessories',
      title: 'Accessories & Humidors',
      subtitle: 'Spanish Cedar Boxes, S.T. Dupont Lighters & Riedel Crystal',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000',
      icon: PackageCheck,
      badge: 'Bespoke Craftsmanship',
    },
    {
      id: 'gifts',
      title: 'Gift Collections',
      subtitle: 'Executive Wine & Cigar Reserve Boxes with Custom Engraving',
      image: 'https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?auto=format&fit=crop&q=80&w=1000',
      icon: Gift,
      badge: 'Celebration Packages',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-8 bg-[#24150F] text-[#F8F3EA]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-sans tracking-[0.2em] text-[#C9A45C] uppercase font-semibold">
            Curated Napa Departments
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
            Featured Collections
          </h2>
          <div className="w-16 h-0.5 bg-[#C9A45C] mx-auto" />
          <p className="text-xs sm:text-sm text-[#F8F3EA]/70 font-sans leading-relaxed">
            Every bottle, cigar, and humidor in our Silverado Trail store is individually inspected for provenance, storage condition, and smoking profile.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((col) => {
            const Icon = col.icon;
            return (
              <div
                key={col.id}
                onClick={() => {
                  setActiveTab(col.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group relative h-96 rounded-2xl overflow-hidden border border-[#C9A45C]/30 hover:border-[#C9A45C] shadow-xl transition-all duration-500 cursor-pointer flex flex-col justify-between p-6"
              >
                {/* Background Image */}
                <img
                  src={col.image}
                  alt={col.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#24150F]/70 to-transparent" />

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="bg-[#4A1018]/90 text-[#C9A45C] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-[#C9A45C]/40 backdrop-blur-md">
                    {col.badge}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#1A1A1A]/80 border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] group-hover:bg-[#C9A45C] group-hover:text-[#24150F] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C]/50 flex items-center justify-center text-[#C9A45C] mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#F8F3EA] group-hover:text-[#C9A45C] transition-colors">
                    {col.title}
                  </h3>
                  <p className="text-xs text-[#F8F3EA]/80 font-sans line-clamp-2">
                    {col.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { PackageCheck, ShieldCheck, Sparkles } from 'lucide-react';

interface AccessoriesViewProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export const AccessoriesView: React.FC<AccessoriesViewProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const accProducts = products.filter((p) => p.category === 'accessories');

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-10 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-full opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=800"
            alt="Spanish Cedar Humidors"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="text-xs font-sans tracking-[0.2em] text-[#C9A45C] uppercase font-bold flex items-center gap-2">
            <PackageCheck className="w-4 h-4" />
            Bespoke Craftsmanship
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
            Cedar Humidors & Luxury Accessories
          </h1>
          <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
            Spanish cedar desktop humidors, S.T. Dupont gold lighters, titanium cutters, and mouth-blown Riedel crystal decanters and glassware engineered for fine wine and cigar preservation.
          </p>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-sans">
        <div className="bg-[#1A1A1A] border border-[#C9A45C]/20 rounded-xl p-5 space-y-2">
          <div className="text-[#C9A45C] font-bold uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Untreated Spanish Cedar</span>
          </div>
          <p className="text-[#F8F3EA]/70">
            Naturally deters tobacco beetles, regulates relative humidity, and imparts aged woody aroma to your cigar collection.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#C9A45C]/20 rounded-xl p-5 space-y-2">
          <div className="text-[#C9A45C] font-bold uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Complimentary Custom Engraving</span>
          </div>
          <p className="text-[#F8F3EA]/70">
            Personalize any humidor or titanium cutter with a brass plate engraved with initials, milestone dates, or corporate logos.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#C9A45C]/20 rounded-xl p-5 space-y-2">
          <div className="text-[#C9A45C] font-bold uppercase tracking-wider flex items-center gap-2">
            <PackageCheck className="w-4 h-4" />
            <span>French & Swiss Imports</span>
          </div>
          <p className="text-[#F8F3EA]/70">
            Direct authorized boutique partner for S.T. Dupont lighters, Xikar precision instruments, and Riedel Austria glassware.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accProducts.map((acc) => (
          <ProductCard
            key={acc.id}
            product={acc}
            onQuickView={onQuickView}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlistIds.includes(acc.id)}
          />
        ))}
      </div>
    </div>
  );
};

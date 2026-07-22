import React, { useState } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Gift, Sparkles, CheckCircle2, Building2 } from 'lucide-react';

interface LuxuryGiftsViewProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onOpenAISommelier: () => void;
}

export const LuxuryGiftsView: React.FC<LuxuryGiftsViewProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onOpenAISommelier,
}) => {
  const giftProducts = products.filter((p) => p.category === 'gifts');
  const [engravingPreview, setEngravingPreview] = useState('Napa Reserve 2026');

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-10 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-full opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?auto=format&fit=crop&q=80&w=800"
            alt="Corporate Gifts"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="text-xs font-sans tracking-[0.2em] text-[#C9A45C] uppercase font-bold flex items-center gap-2">
            <Gift className="w-4 h-4" />
            Executive & Celebration Gifting
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
            Napa Luxury Gift Reserve
          </h1>
          <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
            Exquisite gift packages pairing benchmark Napa Valley Cabernets with rare hand-rolled cigars, Spanish cedar presentation boxes, and custom brass engraving.
          </p>

          <button
            onClick={onOpenAISommelier}
            className="mt-2 inline-flex items-center gap-2 bg-[#4A1018] hover:bg-[#681823] text-[#C9A45C] border border-[#C9A45C]/50 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Request Custom Gift Recommendation</span>
          </button>
        </div>
      </div>

      {/* Engraving Preview Tool Box */}
      <div className="bg-[#1A1A1A] border border-[#C9A45C]/40 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-[#C9A45C]/20 pb-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="text-xs font-bold text-[#C9A45C] uppercase tracking-widest flex items-center gap-2 justify-center md:justify-start">
              <Sparkles className="w-4 h-4" />
              Live Engraving Preview
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#F8F3EA]">
              Personalized Brass Nameplate
            </h3>
            <p className="text-xs text-[#F8F3EA]/70 font-sans max-w-md">
              Type your custom message to see how it will be engraved onto your Spanish cedar gift box.
            </p>
          </div>

          <div className="w-full md:w-80">
            <label className="block text-xs text-[#C9A45C] mb-1 font-semibold">Enter Text (Max 32 Chars)</label>
            <input
              type="text"
              maxLength={32}
              value={engravingPreview}
              onChange={(e) => setEngravingPreview(e.target.value)}
              placeholder="e.g. In Honor of Marcus Vance"
              className="w-full bg-[#24150F] border border-[#C9A45C]/40 rounded-lg px-3.5 py-2.5 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
            />
          </div>
        </div>

        {/* Live Visual Plate */}
        <div className="bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C9A45C] p-6 rounded-xl text-[#24150F] text-center shadow-2xl border border-[#FFF8DC]/60 max-w-lg mx-auto transform hover:scale-[1.02] transition-transform">
          <div className="border border-[#24150F]/30 p-4 rounded-lg">
            <span className="text-[10px] font-sans tracking-[0.3em] uppercase block font-bold opacity-80 mb-1">
              NAPA VALLEY WINE & CIGAR
            </span>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider block my-2 text-[#24150F]">
              "{engravingPreview || 'YOUR NAME / MESSAGE'}"
            </span>
            <span className="text-[10px] font-sans tracking-widest uppercase block opacity-70">
              161 SILVERADO TRAIL • EST. NAPA VALLEY
            </span>
          </div>
        </div>
      </div>

      {/* Corporate Service Banner */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#4A1018] border border-[#C9A45C] flex items-center justify-center text-[#C9A45C] shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold text-[#F8F3EA]">Corporate Volume & VIP Accounts</h4>
            <p className="text-xs text-[#F8F3EA]/70 font-sans">
              Need 10+ custom engraved packages for clients, retreats, or executive gifts? Call our concierge at <a href="tel:707-253-8696" className="text-[#C9A45C] font-bold underline">707-253-8696</a> for dedicated account management.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#C9A45C] font-semibold shrink-0">
          <CheckCircle2 className="w-4 h-4" />
          <span>Multi-Address Shipping Supported</span>
        </div>
      </div>

      {/* Gift Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {giftProducts.map((gift) => (
          <ProductCard
            key={gift.id}
            product={gift}
            onQuickView={onQuickView}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlistIds.includes(gift.id)}
          />
        ))}
      </div>
    </div>
  );
};

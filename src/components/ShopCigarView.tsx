import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Search, Flame, Sparkles, ShieldCheck, Thermometer } from 'lucide-react';

interface ShopCigarViewProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onOpenAISommelier: () => void;
}

export const ShopCigarView: React.FC<ShopCigarViewProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onOpenAISommelier,
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedStrength, setSelectedStrength] = useState<string>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const cigarProducts = useMemo(() => {
    return products.filter((p) => p.category === 'cigar');
  }, [products]);

  const filteredCigars = useMemo(() => {
    return cigarProducts
      .filter((cigar) => {
        if (selectedBrand !== 'all' && cigar.brand !== selectedBrand) return false;
        if (selectedStrength !== 'all' && cigar.strength !== selectedStrength) return false;
        if (selectedOrigin !== 'all' && cigar.origin !== selectedOrigin) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = cigar.name.toLowerCase().includes(q);
          const matchBrand = cigar.brand?.toLowerCase().includes(q);
          const matchNotes = cigar.flavorNotes?.some((n) => n.toLowerCase().includes(q));
          if (!matchName && !matchBrand && !matchNotes) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [cigarProducts, selectedBrand, selectedStrength, selectedOrigin, searchQuery, sortBy]);

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-10 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-full opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&q=80&w=800"
            alt="Walk in Spanish Cedar Humidor"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="text-xs font-sans tracking-[0.2em] text-[#C9A45C] uppercase font-bold flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#C9A45C]" />
            Walk-In Spanish Cedar Humidor Boutique
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
            Artisanal Cigars & Rare Sticks
          </h1>
          <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
            Hand-rolled long-filler cigars from master blenders in the Dominican Republic, Nicaragua, and Cuba. Maintained at a continuous 70°F and 70% relative humidity.
          </p>

          <button
            onClick={onOpenAISommelier}
            className="mt-2 inline-flex items-center gap-2 bg-[#4A1018] hover:bg-[#681823] text-[#C9A45C] border border-[#C9A45C]/50 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Need Tobacconist Advice? Ask AI Assistant</span>
          </button>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-[#1A1A1A] border border-[#C9A45C]/20 rounded-xl p-4 sm:p-6 space-y-4 font-sans text-xs">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#C9A45C] absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Padrón, OpusX, Espresso, Broadleaf..."
              className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded-lg pl-9 pr-4 py-2 text-xs text-[#F8F3EA] placeholder-[#F8F3EA]/40 focus:outline-none focus:border-[#C9A45C]"
            />
          </div>

          {/* Filter Selects */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Brand Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[#C9A45C] font-semibold hidden sm:inline">Brand:</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-[#24150F] border border-[#C9A45C]/30 rounded-lg px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="all">All Brands</option>
                <option value="Davidoff">Davidoff</option>
                <option value="Padrón">Padrón</option>
                <option value="Arturo Fuente">Arturo Fuente (OpusX)</option>
                <option value="Cohiba">Cohiba</option>
                <option value="Liga Privada">Liga Privada</option>
                <option value="Montecristo">Montecristo</option>
              </select>
            </div>

            {/* Strength Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[#C9A45C] font-semibold hidden sm:inline">Strength:</span>
              <select
                value={selectedStrength}
                onChange={(e) => setSelectedStrength(e.target.value)}
                className="bg-[#24150F] border border-[#C9A45C]/30 rounded-lg px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="all">All Strengths</option>
                <option value="Mild">Mild</option>
                <option value="Medium">Medium</option>
                <option value="Medium-Full">Medium-Full</option>
                <option value="Full">Full</option>
              </select>
            </div>

            {/* Origin Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[#C9A45C] font-semibold hidden sm:inline">Origin:</span>
              <select
                value={selectedOrigin}
                onChange={(e) => setSelectedOrigin(e.target.value)}
                className="bg-[#24150F] border border-[#C9A45C]/30 rounded-lg px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="all">All Origins</option>
                <option value="Dominican Republic">Dominican Republic</option>
                <option value="Nicaragua">Nicaragua</option>
              </select>
            </div>

            {/* Sort Select */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#24150F] border border-[#C9A45C]/30 rounded-lg px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C] ml-auto lg:ml-0"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Applied Filters Reset */}
        {(selectedBrand !== 'all' || selectedStrength !== 'all' || selectedOrigin !== 'all' || searchQuery) && (
          <div className="pt-2 border-t border-[#C9A45C]/10 flex items-center justify-between text-xs text-[#C9A45C]">
            <span>Showing {filteredCigars.length} matching cigars</span>
            <button
              onClick={() => {
                setSelectedBrand('all');
                setSelectedStrength('all');
                setSelectedOrigin('all');
                setSearchQuery('');
              }}
              className="hover:underline text-[#F8F3EA]/80 hover:text-[#C9A45C]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Humidor Guarantee Badge Bar */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-[#C9A45C]">
          <Thermometer className="w-4 h-4 shrink-0" />
          <span className="font-semibold">Humidity Guarded:</span>
          <span className="text-[#F8F3EA]/80">All cigars ship in sealed Boveda 69% humidity packs.</span>
        </div>
        <div className="flex items-center gap-2 text-[#C9A45C]">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span className="font-semibold">Authenticity:</span>
          <span className="text-[#F8F3EA]/80">Factory direct authorized retailer.</span>
        </div>
      </div>

      {/* Products Grid */}
      {filteredCigars.length === 0 ? (
        <div className="bg-[#24150F] p-12 rounded-2xl border border-[#C9A45C]/20 text-center space-y-3">
          <Flame className="w-12 h-12 text-[#C9A45C] mx-auto" />
          <h3 className="font-serif text-xl font-bold text-[#F8F3EA]">No matching cigars found</h3>
          <p className="text-xs text-[#F8F3EA]/60 font-sans max-w-sm mx-auto">
            Try selecting a different brand or strength, or ask our Tobacconist AI for personal recommendations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCigars.map((cigar) => (
            <ProductCard
              key={cigar.id}
              product={cigar}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(cigar.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

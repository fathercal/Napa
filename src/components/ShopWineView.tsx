import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, Wine, Sparkles, Award } from 'lucide-react';

interface ShopWineViewProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onOpenAISommelier: () => void;
}

export const ShopWineView: React.FC<ShopWineViewProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onOpenAISommelier,
}) => {
  const [selectedVarietal, setSelectedVarietal] = useState<string>('all');
  const [selectedAppellation, setSelectedAppellation] = useState<string>('all');
  const [minScore, setMinScore] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const wineProducts = useMemo(() => {
    return products.filter((p) => p.category === 'wine');
  }, [products]);

  const filteredWines = useMemo(() => {
    return wineProducts
      .filter((wine) => {
        if (selectedVarietal !== 'all' && wine.varietal !== selectedVarietal) return false;
        if (selectedAppellation !== 'all' && !wine.appellation?.includes(selectedAppellation)) return false;
        if (minScore && !wine.criticScore?.includes('95') && !wine.criticScore?.includes('98') && !wine.criticScore?.includes('99')) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = wine.name.toLowerCase().includes(q);
          const matchApp = wine.appellation?.toLowerCase().includes(q);
          const matchNotes = wine.tastingNotes?.some((n) => n.toLowerCase().includes(q));
          if (!matchName && !matchApp && !matchNotes) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [wineProducts, selectedVarietal, selectedAppellation, minScore, searchQuery, sortBy]);

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-10 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-full opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800"
            alt="Wine Cellar"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="text-xs font-sans tracking-[0.2em] text-[#C9A45C] uppercase font-bold flex items-center gap-2">
            <Wine className="w-4 h-4" />
            Napa Valley Cellar Collection
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
            Fine Wines & Rare Vintages
          </h1>
          <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
            Discover benchmark Cabernet Sauvignons from Oakville, Rutherford, and Stags Leap, alongside elegant Chardonnays and classic red blends kept at ideal cellar temperature.
          </p>

          <button
            onClick={onOpenAISommelier}
            className="mt-2 inline-flex items-center gap-2 bg-[#4A1018] hover:bg-[#681823] text-[#C9A45C] border border-[#C9A45C]/50 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Need Pairing Help? Ask AI Sommelier</span>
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
              placeholder="Search Opus One, Rutherford, Blackberry..."
              className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded-lg pl-9 pr-4 py-2 text-xs text-[#F8F3EA] placeholder-[#F8F3EA]/40 focus:outline-none focus:border-[#C9A45C]"
            />
          </div>

          {/* Filter Selects */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Varietal Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[#C9A45C] font-semibold hidden sm:inline">Varietal:</span>
              <select
                value={selectedVarietal}
                onChange={(e) => setSelectedVarietal(e.target.value)}
                className="bg-[#24150F] border border-[#C9A45C]/30 rounded-lg px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="all">All Varietals</option>
                <option value="Cabernet Sauvignon">Cabernet Sauvignon</option>
                <option value="Red Blend">Red Blend</option>
                <option value="Chardonnay">Chardonnay</option>
              </select>
            </div>

            {/* Appellation Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[#C9A45C] font-semibold hidden sm:inline">Appellation:</span>
              <select
                value={selectedAppellation}
                onChange={(e) => setSelectedAppellation(e.target.value)}
                className="bg-[#24150F] border border-[#C9A45C]/30 rounded-lg px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              >
                <option value="all">All Appellations</option>
                <option value="Oakville">Oakville</option>
                <option value="Rutherford">Rutherford</option>
                <option value="Stags Leap">Stags Leap District</option>
                <option value="Calistoga">Calistoga</option>
                <option value="Yountville">Yountville</option>
              </select>
            </div>

            {/* 95+ Score Filter */}
            <button
              onClick={() => setMinScore(!minScore)}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                minScore
                  ? 'bg-[#4A1018] border-[#C9A45C] text-[#C9A45C]'
                  : 'bg-[#24150F] border-[#C9A45C]/30 text-[#F8F3EA]/70 hover:text-[#F8F3EA]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>95+ Points Only</span>
            </button>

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
        {(selectedVarietal !== 'all' || selectedAppellation !== 'all' || minScore || searchQuery) && (
          <div className="pt-2 border-t border-[#C9A45C]/10 flex items-center justify-between text-xs text-[#C9A45C]">
            <span>Showing {filteredWines.length} matching wines</span>
            <button
              onClick={() => {
                setSelectedVarietal('all');
                setSelectedAppellation('all');
                setMinScore(false);
                setSearchQuery('');
              }}
              className="hover:underline text-[#F8F3EA]/80 hover:text-[#C9A45C]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Products Grid */}
      {filteredWines.length === 0 ? (
        <div className="bg-[#24150F] p-12 rounded-2xl border border-[#C9A45C]/20 text-center space-y-3">
          <Wine className="w-12 h-12 text-[#C9A45C] mx-auto" />
          <h3 className="font-serif text-xl font-bold text-[#F8F3EA]">No matching wines found</h3>
          <p className="text-xs text-[#F8F3EA]/60 font-sans max-w-sm mx-auto">
            Try adjusting your varietal or score filters, or ask our AI Sommelier to suggest custom allocations.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWines.map((wine) => (
            <ProductCard
              key={wine.id}
              product={wine}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(wine.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

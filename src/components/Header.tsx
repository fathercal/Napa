import React, { useState } from 'react';
import { Wine, Search, ShoppingBag, Heart, Phone, MapPin, Sparkles, Menu, X, ChevronRight, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAISommelier: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAISommelier,
  searchQuery,
  setSearchQuery,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'wine', label: 'Shop Wine' },
    { id: 'cigars', label: 'Shop Cigars' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'gifts', label: 'Luxury Gifts' },
    { id: 'napa-experience', label: 'Napa Experience' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#24150F] text-[#F8F3EA] border-b border-[#C9A45C]/30 shadow-xl transition-all">
      {/* Top Bar */}
      <div className="bg-[#1A1A1A] border-b border-[#C9A45C]/20 text-xs py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[#F8F3EA]/80 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1.5 hover:text-[#C9A45C] transition-colors">
              <MapPin className="w-3.5 h-3.5 text-[#C9A45C]" />
              161 Silverado Trail, Napa, CA 94559
            </span>
            <span className="hidden sm:inline text-[#C9A45C]/40">•</span>
            <a href="tel:707-253-8696" className="flex items-center gap-1.5 hover:text-[#C9A45C] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#C9A45C]" />
              707-253-8696
            </a>
            <span className="hidden lg:inline text-[#C9A45C]/40">•</span>
            <span className="hidden lg:inline-flex items-center gap-1 text-[#C9A45C]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified 21+ Boutique
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAISommelier}
              className="inline-flex items-center gap-1.5 bg-[#4A1018] hover:bg-[#681823] text-[#C9A45C] hover:text-white px-3 py-1 rounded-full text-xs font-medium border border-[#C9A45C]/40 transition-all cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>AI Sommelier & Tobacconist</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C] flex items-center justify-center text-[#C9A45C] group-hover:scale-105 transition-transform shadow-md">
            <Wine className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#F8F3EA] group-hover:text-[#C9A45C] transition-colors block leading-none">
              NAPA VALLEY
            </span>
            <span className="text-[10px] sm:text-xs font-sans tracking-[0.25em] text-[#C9A45C] uppercase block mt-1 font-medium">
              WINE & CIGAR
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`px-3 py-2 text-xs font-medium tracking-wider uppercase transition-all relative cursor-pointer ${
                  isActive
                    ? 'text-[#C9A45C] font-semibold'
                    : 'text-[#F8F3EA]/80 hover:text-[#C9A45C]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#C9A45C] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Toggle / Input */}
          <div className="relative">
            {searchOpen ? (
              <div className="flex items-center bg-[#1A1A1A] border border-[#C9A45C]/50 rounded-full px-3 py-1.5 text-xs text-[#F8F3EA]">
                <Search className="w-3.5 h-3.5 text-[#C9A45C] mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Opus One, Cohiba, Humidor..."
                  className="bg-transparent focus:outline-none text-xs text-[#F8F3EA] w-36 sm:w-52 placeholder-[#F8F3EA]/40"
                  autoFocus
                />
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="text-[#F8F3EA]/60 hover:text-[#F8F3EA] ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-full hover:bg-[#1A1A1A] text-[#F8F3EA]/80 hover:text-[#C9A45C] transition-colors cursor-pointer"
                title="Search Store"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            className="p-2 rounded-full hover:bg-[#1A1A1A] text-[#F8F3EA]/80 hover:text-[#C9A45C] transition-colors relative cursor-pointer"
            title="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-[#C9A45C] text-[#24150F] text-[10px] font-bold rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 bg-[#4A1018] hover:bg-[#5e1520] text-[#F8F3EA] px-3.5 py-2 rounded-full border border-[#C9A45C]/40 transition-all cursor-pointer shadow-md"
            title="Shopping Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-[#C9A45C]" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#C9A45C] text-[#24150F] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden sm:inline text-xs font-medium tracking-wide">Cart</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-[#F8F3EA] hover:text-[#C9A45C] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#1A1A1A] border-b border-[#C9A45C]/30 px-6 py-6 transition-all animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`flex items-center justify-between py-2 text-sm font-medium tracking-wider uppercase transition-colors ${
                    isActive ? 'text-[#C9A45C]' : 'text-[#F8F3EA]/80 hover:text-[#C9A45C]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#C9A45C]/50" />
                </button>
              );
            })}
          </nav>

          <div className="mt-6 pt-6 border-t border-[#C9A45C]/20 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAISommelier();
              }}
              className="w-full bg-[#4A1018] text-[#C9A45C] border border-[#C9A45C]/50 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Sommelier & Tobacconist</span>
            </button>

            <div className="text-xs text-[#F8F3EA]/60 text-center font-sans space-y-1 mt-2">
              <p>📍 161 Silverado Trail, Napa, CA 94559</p>
              <p>📞 707-253-8696</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

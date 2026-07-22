import React, { useState } from 'react';
import { Product } from '../types';
import { Star, Eye, Heart, ShoppingBag, Check, Flame, Wine } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const renderStrengthMeter = (strength?: string) => {
    if (!strength) return null;
    let filled = 1;
    if (strength === 'Medium') filled = 2;
    if (strength === 'Medium-Full') filled = 3;
    if (strength === 'Full') filled = 4;

    return (
      <div className="flex items-center gap-1.5 text-xs text-[#F8F3EA]/70">
        <span className="text-[11px] uppercase tracking-wider text-[#C9A45C]">Strength:</span>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4].map((step) => (
            <Flame
              key={step}
              className={`w-3.5 h-3.5 ${
                step <= filled ? 'text-[#C9A45C] fill-[#C9A45C]' : 'text-[#F8F3EA]/20'
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] font-medium text-[#F8F3EA]">{strength}</span>
      </div>
    );
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group bg-[#24150F] border border-[#C9A45C]/20 hover:border-[#C9A45C] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Top Image Container */}
      <div className="relative aspect-[4/3] bg-[#1A1A1A] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Badge Overlay */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#4A1018] text-[#C9A45C] text-[10px] font-bold uppercase tracking-widest py-1 px-2.5 rounded border border-[#C9A45C]/40 shadow-md">
            {product.badge}
          </span>
        )}

        {/* Wishlist Button Overlay */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
            isWishlisted
              ? 'bg-[#4A1018] text-[#C9A45C] border-[#C9A45C]'
              : 'bg-black/40 text-white/80 hover:text-white border-white/20'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#C9A45C]' : ''}`} />
        </button>

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="bg-[#F8F3EA] hover:bg-[#C9A45C] text-[#24150F] text-xs font-semibold uppercase tracking-wider py-2 px-4 rounded-full flex items-center gap-2 shadow-xl transition-all transform translate-y-2 group-hover:translate-y-0 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Subcategory & Rating */}
          <div className="flex items-center justify-between text-xs text-[#C9A45C] mb-1.5 font-sans">
            <span className="uppercase tracking-widest font-semibold text-[10px] flex items-center gap-1">
              {product.category === 'wine' && <Wine className="w-3 h-3 text-[#C9A45C]" />}
              {product.category === 'cigar' && <Flame className="w-3 h-3 text-[#C9A45C]" />}
              {product.subcategory || product.category}
            </span>

            <div className="flex items-center gap-1 text-[#C9A45C]">
              <Star className="w-3.5 h-3.5 fill-[#C9A45C]" />
              <span className="font-semibold text-xs text-[#F8F3EA]">{product.rating}</span>
              <span className="text-[#F8F3EA]/50 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-lg font-semibold text-[#F8F3EA] group-hover:text-[#C9A45C] transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Wine / Cigar Highlights */}
          {product.category === 'wine' && product.tastingNotes && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {product.tastingNotes.slice(0, 3).map((note, idx) => (
                <span
                  key={idx}
                  className="bg-[#1A1A1A] text-[#F8F3EA]/70 text-[10px] px-2 py-0.5 rounded border border-[#C9A45C]/20"
                >
                  {note}
                </span>
              ))}
            </div>
          )}

          {product.category === 'cigar' && (
            <div className="mt-2.5">
              {renderStrengthMeter(product.strength)}
            </div>
          )}

          {/* Description snippet */}
          <p className="text-xs text-[#F8F3EA]/60 line-clamp-2 mt-2 font-sans">
            {product.description}
          </p>
        </div>

        {/* Footer Price & Add to Cart */}
        <div className="pt-3 border-t border-[#C9A45C]/20 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-serif font-bold text-[#C9A45C]">
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#F8F3EA]/40 line-through font-sans">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            {product.vintage && (
              <span className="text-[10px] text-[#F8F3EA]/60 uppercase tracking-wider block">
                Vintage {product.vintage}
              </span>
            )}
          </div>

          <button
            onClick={handleAdd}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-md cursor-pointer ${
              added
                ? 'bg-[#2E6F40] text-white'
                : 'bg-[#4A1018] hover:bg-[#681823] text-[#F8F3EA] border border-[#C9A45C]/40 hover:border-[#C9A45C]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-[#C9A45C]" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

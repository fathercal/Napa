import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingBag, Heart, ShieldCheck, MapPin, Flame, Wine, Gift, Check } from 'lucide-react';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, giftWrap?: boolean, engravingText?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [engravingText, setEngravingText] = useState('');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity, giftWrap, engravingText);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div
        className="bg-[#24150F] text-[#F8F3EA] border border-[#C9A45C]/40 rounded-2xl max-w-3xl w-full p-6 md:p-8 shadow-2xl relative my-8 overflow-hidden animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#1A1A1A] text-[#F8F3EA]/70 hover:text-[#C9A45C] hover:bg-[#2A1A14] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column: Image */}
          <div className="relative rounded-xl overflow-hidden bg-[#1A1A1A] border border-[#C9A45C]/20 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 md:h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 bg-[#4A1018] text-[#C9A45C] text-xs font-bold uppercase tracking-wider py-1 px-3 rounded border border-[#C9A45C]/40">
                {product.badge}
              </span>
            )}
          </div>

          {/* Right Column: Details */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-[#C9A45C] mb-2 font-sans">
                <span className="uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  {product.category === 'wine' && <Wine className="w-3.5 h-3.5" />}
                  {product.category === 'cigar' && <Flame className="w-3.5 h-3.5" />}
                  {product.subcategory || product.category}
                </span>

                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#C9A45C]" />
                  <span className="font-semibold text-sm text-[#F8F3EA]">{product.rating}</span>
                  <span className="text-[#F8F3EA]/50">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F8F3EA] leading-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="flex items-baseline gap-3 my-3">
                <span className="text-2xl font-serif font-bold text-[#C9A45C]">
                  ${product.price}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#F8F3EA]/40 line-through">
                    ${product.originalPrice}
                  </span>
                )}
                {product.criticScore && (
                  <span className="bg-[#4A1018] text-[#C9A45C] text-xs font-semibold px-2.5 py-0.5 rounded border border-[#C9A45C]/30">
                    {product.criticScore}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#F8F3EA]/80 font-sans leading-relaxed">
                {product.description}
              </p>

              {/* Specific Attributes */}
              {product.category === 'wine' && (
                <div className="mt-4 p-3 bg-[#1A1A1A] rounded-lg border border-[#C9A45C]/20 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#C9A45C]">Appellation:</span>
                    <span className="text-[#F8F3EA] font-medium">{product.appellation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#C9A45C]">Varietal & Vintage:</span>
                    <span className="text-[#F8F3EA] font-medium">{product.varietal} ({product.vintage})</span>
                  </div>
                  {product.tastingNotes && (
                    <div className="pt-1">
                      <span className="text-[#C9A45C] block mb-1">Tasting Notes:</span>
                      <div className="flex flex-wrap gap-1">
                        {product.tastingNotes.map((note, idx) => (
                          <span key={idx} className="bg-[#24150F] text-[#F8F3EA] px-2 py-0.5 rounded border border-[#C9A45C]/30 text-[11px]">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {product.foodPairings && (
                    <div className="pt-1 text-[11px] text-[#F8F3EA]/70">
                      <span className="text-[#C9A45C]">Pairing: </span>
                      {product.foodPairings.join(', ')}
                    </div>
                  )}
                </div>
              )}

              {product.category === 'cigar' && (
                <div className="mt-4 p-3 bg-[#1A1A1A] rounded-lg border border-[#C9A45C]/20 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#C9A45C]">Brand & Origin:</span>
                    <span className="text-[#F8F3EA] font-medium">{product.brand} ({product.origin})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#C9A45C]">Strength & Wrapper:</span>
                    <span className="text-[#F8F3EA] font-medium">{product.strength} • {product.wrapper}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#C9A45C]">Ring Gauge & Length:</span>
                    <span className="text-[#F8F3EA] font-medium">{product.ringGauge} Ring • {product.length} ({product.smokeTime})</span>
                  </div>
                  {product.flavorNotes && (
                    <div className="pt-1">
                      <span className="text-[#C9A45C] block mb-1">Flavor Profile:</span>
                      <div className="flex flex-wrap gap-1">
                        {product.flavorNotes.map((note, idx) => (
                          <span key={idx} className="bg-[#24150F] text-[#F8F3EA] px-2 py-0.5 rounded border border-[#C9A45C]/30 text-[11px]">
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {product.includedItems && (
                <div className="mt-4 p-3 bg-[#1A1A1A] rounded-lg border border-[#C9A45C]/20 text-xs space-y-1">
                  <span className="text-[#C9A45C] font-semibold block mb-1">Package Includes:</span>
                  <ul className="list-disc list-inside text-[#F8F3EA]/80 space-y-0.5">
                    {product.includedItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Gift & Engraving Extras */}
              <div className="mt-4 space-y-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-[#F8F3EA]/80 hover:text-[#C9A45C]">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="rounded border-[#C9A45C] text-[#4A1018] focus:ring-[#C9A45C]"
                  />
                  <Gift className="w-4 h-4 text-[#C9A45C]" />
                  <span>Add Luxury Gift Box & Gold Ribbon (+ $15)</span>
                </label>

                {product.category === 'accessories' || product.category === 'gifts' ? (
                  <div>
                    <label className="block text-[11px] text-[#C9A45C] mb-1 font-medium">
                      Complimentary Engraving Plate Text (Optional):
                    </label>
                    <input
                      type="text"
                      maxLength={30}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      placeholder="e.g. Happy 50th Birthday James"
                      className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-1.5 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>
                ) : null}
              </div>

              {/* Stock Location Notice */}
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#C9A45C]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>In Stock & Ready for Pickup or Courier at 161 Silverado Trail Boutique</span>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="pt-4 border-t border-[#C9A45C]/20 flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center border border-[#C9A45C]/40 rounded-lg bg-[#1A1A1A] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm font-bold text-[#F8F3EA] hover:text-[#C9A45C]"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold text-[#C9A45C]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-sm font-bold text-[#F8F3EA] hover:text-[#C9A45C]"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className={`flex-1 py-3 px-6 rounded-lg font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg ${
                  added
                    ? 'bg-[#2E6F40] text-white'
                    : 'bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag • ${(product.price * quantity + (giftWrap ? 15 : 0)).toFixed(2)}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'bg-[#4A1018] border-[#C9A45C] text-[#C9A45C]'
                    : 'border-[#C9A45C]/40 text-[#F8F3EA]/80 hover:text-[#C9A45C] hover:border-[#C9A45C]'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#C9A45C]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

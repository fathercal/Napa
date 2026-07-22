import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Gift, Truck, MapPin } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => {
    const itemTotal = item.product.price * item.quantity + (item.giftWrap ? 15 : 0);
    return acc + itemTotal;
  }, 0);

  const freeShippingThreshold = 250;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#24150F] text-[#F8F3EA] border-l border-[#C9A45C]/40 shadow-2xl flex flex-col justify-between">
          {/* Drawer Header */}
          <div className="p-6 border-b border-[#C9A45C]/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#C9A45C]" />
              <h2 className="font-serif text-xl font-bold tracking-wide">
                Your Luxury Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[#1A1A1A] text-[#F8F3EA]/70 hover:text-[#C9A45C] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#1A1A1A] p-4 border-b border-[#C9A45C]/20 text-xs font-sans">
            <div className="flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5 text-[#C9A45C] font-medium">
                <Truck className="w-4 h-4" />
                {remainingForFreeShipping === 0 ? (
                  <span className="text-[#2E6F40] font-bold">Unlocked Free Climate-Controlled Delivery!</span>
                ) : (
                  <span>Add ${remainingForFreeShipping.toFixed(2)} for Free Courier Delivery</span>
                )}
              </span>
            </div>
            <div className="w-full bg-[#24150F] h-2 rounded-full overflow-hidden border border-[#C9A45C]/20">
              <div
                className="bg-[#C9A45C] h-full transition-all duration-500 rounded-full"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-[#C9A45C]/10">
            {cart.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#1A1A1A] border border-[#C9A45C]/30 flex items-center justify-center text-[#C9A45C]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-lg text-[#F8F3EA]">Your shopping bag is empty</h3>
                <p className="text-xs text-[#F8F3EA]/60 font-sans max-w-xs mx-auto">
                  Explore our fine Napa Valley Cabernet Sauvignons, rare Cuban & Dominican cigars, and handcrafted cedar humidors.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.product.id} className="pt-4 first:pt-0 flex gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg bg-[#1A1A1A] border border-[#C9A45C]/20 shrink-0"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif text-sm font-semibold text-[#F8F3EA] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-[#F8F3EA]/40 hover:text-[#4A1018] ml-2 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-xs text-[#C9A45C] font-semibold mt-0.5">
                        ${item.product.price} {item.giftWrap && <span className="text-[#F8F3EA]/60 font-normal">(+ $15 Gift Wrap)</span>}
                      </div>

                      {item.engravingText && (
                        <div className="text-[10px] text-[#C9A45C] bg-[#1A1A1A] px-2 py-0.5 rounded mt-1 border border-[#C9A45C]/20 truncate">
                          Engraved: "{item.engravingText}"
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#C9A45C]/30 rounded bg-[#1A1A1A] px-2 py-0.5 text-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="text-[#F8F3EA]/80 hover:text-[#C9A45C] px-1 font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 font-semibold text-[#C9A45C]">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="text-[#F8F3EA]/80 hover:text-[#C9A45C] px-1 font-bold"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-serif font-bold text-[#F8F3EA]">
                        ${((item.product.price + (item.giftWrap ? 15 : 0)) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-[#C9A45C]/30 bg-[#1A1A1A] space-y-4">
              <div className="space-y-1.5 text-xs font-sans">
                <div className="flex justify-between text-[#F8F3EA]/70">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#F8F3EA]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#F8F3EA]/70">
                  <span>California Alcohol & Sales Tax (Est. 7.75%)</span>
                  <span>${(subtotal * 0.0775).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#F8F3EA]/70">
                  <span>Climate Controlled Delivery</span>
                  <span>{remainingForFreeShipping === 0 ? <span className="text-[#2E6F40] font-bold">FREE</span> : '$25.00'}</span>
                </div>
                <div className="pt-2 border-t border-[#C9A45C]/20 flex justify-between text-base font-serif font-bold text-[#C9A45C]">
                  <span>Total Estimated</span>
                  <span>
                    ${(subtotal * 1.0775 + (remainingForFreeShipping === 0 ? 0 : 25)).toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-[#F8F3EA]/60">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>21+ Adult Signature & Government ID Required Upon Delivery</span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

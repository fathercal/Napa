import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data/catalog';
import { Product, CartItem } from './types';

// Components
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { FeaturedCollections } from './components/FeaturedCollections';
import { BrandExperience } from './components/BrandExperience';
import { ShopWineView } from './components/ShopWineView';
import { ShopCigarView } from './components/ShopCigarView';
import { AccessoriesView } from './components/AccessoriesView';
import { LuxuryGiftsView } from './components/LuxuryGiftsView';
import { NapaExperienceView } from './components/NapaExperienceView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';

// Modals & Drawers
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AISommelierModal } from './components/AISommelierModal';

import { Sparkles, CheckCircle2, ShoppingBag, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Cart state with local storage persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('nvwc_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state with local storage persistence
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nvwc_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAISommelierOpen, setIsAISommelierOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('nvwc_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('nvwc_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, quantity = 1, options?: { giftWrap?: boolean; engravingText?: string }) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        if (options?.giftWrap) updated[existingIdx].giftWrap = true;
        if (options?.engravingText) updated[existingIdx].engravingText = options.engravingText;
        return updated;
      }
      return [...prev, { product, quantity, giftWrap: options?.giftWrap, engravingText: options?.engravingText }];
    });
    showToast(`Added "${product.name}" to your bag`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Handlers
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.includes(product.id)) {
        showToast(`Removed from wishlist`);
        return prev.filter((id) => id !== product.id);
      } else {
        showToast(`Saved to wishlist`);
        return [...prev, product.id];
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-[#F8F3EA] font-sans antialiased flex flex-col justify-between selection:bg-[#C9A45C] selection:text-[#24150F]">
      {/* 21+ Age Gate Modal */}
      <AgeVerificationModal />

      {/* Navigation Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAISommelier={() => setIsAISommelierOpen(true)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            <Hero
              onExploreClick={() => {
                setActiveTab('wine');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onVisitStoreClick={() => {
                setActiveTab('napa-guide');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAISommelier={() => setIsAISommelierOpen(true)}
            />
            <FeaturedCollections
              setActiveTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <BrandExperience
              onVisitStoreClick={() => {
                setActiveTab('napa-guide');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAISommelier={() => setIsAISommelierOpen(true)}
            />
          </div>
        )}

        {activeTab === 'wine' && (
          <ShopWineView
            products={PRODUCTS}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist}
            onOpenAISommelier={() => setIsAISommelierOpen(true)}
          />
        )}

        {activeTab === 'cigars' && (
          <ShopCigarView
            products={PRODUCTS}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist}
            onOpenAISommelier={() => setIsAISommelierOpen(true)}
          />
        )}

        {activeTab === 'accessories' && (
          <AccessoriesView
            products={PRODUCTS}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist}
          />
        )}

        {activeTab === 'gifts' && (
          <LuxuryGiftsView
            products={PRODUCTS}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlist}
            onOpenAISommelier={() => setIsAISommelierOpen(true)}
          />
        )}

        {activeTab === 'napa-guide' && <NapaExperienceView />}

        {activeTab === 'about' && <AboutView />}

        {activeTab === 'contact' && <ContactView />}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Floating Quick AI Sommelier Button */}
      <button
        onClick={() => setIsAISommelierOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#4A1018] hover:bg-[#681823] text-[#F8F3EA] border border-[#C9A45C] shadow-2xl rounded-full px-5 py-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#C9A45C] animate-pulse" />
        <span className="hidden sm:inline">Ask AI Sommelier</span>
      </button>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 right-6 z-50 bg-[#24150F] border border-[#C9A45C] text-[#F8F3EA] px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-sans animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-[#C9A45C]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onClearCart={handleClearCart}
      />

      <AISommelierModal
        isOpen={isAISommelierOpen}
        onClose={() => setIsAISommelierOpen(false)}
      />
    </div>
  );
}

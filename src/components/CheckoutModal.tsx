import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, CheckCircle, ShieldCheck, CreditCard, Truck, MapPin, Wine, Lock } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'form' | 'success'>('form');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    birthDate: '',
    address: '',
    city: 'Napa',
    state: 'CA',
    zip: '94559',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '888',
    ageVerified: true,
  });

  const subtotal = cart.reduce((acc, item) => {
    return acc + (item.product.price + (item.giftWrap ? 15 : 0)) * item.quantity;
  }, 0);

  const shipping = fulfillment === 'pickup' ? 0 : (subtotal >= 250 ? 0 : 25);
  const tax = subtotal * 0.0775;
  const total = subtotal + tax + shipping;

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    onClearCart();
  };

  const orderId = `NVWC-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-[#24150F] text-[#F8F3EA] border border-[#C9A45C]/40 rounded-2xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#1A1A1A] text-[#F8F3EA]/70 hover:text-[#C9A45C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#C9A45C]/20">
              <Wine className="w-7 h-7 text-[#C9A45C]" />
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F8F3EA]">
                  Napa Valley Luxury Checkout
                </h2>
                <p className="text-xs text-[#F8F3EA]/60 font-sans">
                  Encrypted 256-bit SSL • 161 Silverado Trail Boutique Fulfillment
                </p>
              </div>
            </div>

            <form onSubmit={handleCompleteOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Form Inputs */}
              <div className="lg:col-span-7 space-y-5 text-xs font-sans">
                {/* Fulfillment Selection */}
                <div>
                  <label className="block text-[#C9A45C] font-semibold uppercase tracking-wider mb-2">
                    Fulfillment Method
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`p-3 rounded-lg border text-left transition-all flex flex-col justify-between cursor-pointer ${
                        fulfillment === 'delivery'
                          ? 'bg-[#4A1018] border-[#C9A45C] text-[#F8F3EA]'
                          : 'bg-[#1A1A1A] border-[#C9A45C]/20 text-[#F8F3EA]/70 hover:border-[#C9A45C]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <Truck className="w-4 h-4 text-[#C9A45C]" />
                        <span className="font-semibold text-xs text-[#C9A45C]">
                          {subtotal >= 250 ? 'FREE' : '$25.00'}
                        </span>
                      </div>
                      <span className="font-medium text-xs">Express Climate Delivery</span>
                      <span className="text-[10px] opacity-60">FedEx Temp-Controlled 1-2 Days</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`p-3 rounded-lg border text-left transition-all flex flex-col justify-between cursor-pointer ${
                        fulfillment === 'pickup'
                          ? 'bg-[#4A1018] border-[#C9A45C] text-[#F8F3EA]'
                          : 'bg-[#1A1A1A] border-[#C9A45C]/20 text-[#F8F3EA]/70 hover:border-[#C9A45C]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <MapPin className="w-4 h-4 text-[#C9A45C]" />
                        <span className="font-semibold text-xs text-[#2E6F40]">FREE</span>
                      </div>
                      <span className="font-medium text-xs">Boutique Pickup</span>
                      <span className="text-[10px] opacity-60">161 Silverado Trail, Napa</span>
                    </button>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="space-y-3">
                  <h3 className="font-serif text-sm font-semibold text-[#C9A45C] border-b border-[#C9A45C]/20 pb-1">
                    1. Contact & Age Verification
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Full Legal Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Johnathan Sterling"
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Phone Number (For Delivery/Pickup Alert) *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="707-555-0199"
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Date of Birth (MM/DD/YYYY) *</label>
                      <input
                        type="text"
                        required
                        value={formData.birthDate}
                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                        placeholder="05/18/1982"
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                      />
                    </div>
                  </div>
                </div>

                {/* Address Info */}
                {fulfillment === 'delivery' && (
                  <div className="space-y-3">
                    <h3 className="font-serif text-sm font-semibold text-[#C9A45C] border-b border-[#C9A45C]/20 pb-1">
                      2. Delivery Address
                    </h3>
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Street Address *</label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="1234 Silverado Trail"
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">City</label>
                        <input
                          type="text"
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">State</label>
                        <input
                          type="text"
                          required
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Zip Code</label>
                        <input
                          type="text"
                          required
                          value={formData.zip}
                          onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                          className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Payment Info */}
                <div className="space-y-3">
                  <h3 className="font-serif text-sm font-semibold text-[#C9A45C] border-b border-[#C9A45C]/20 pb-1 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#C9A45C]" />
                    <span>3. Payment Information</span>
                  </h3>

                  <div>
                    <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Card Number *</label>
                    <input
                      type="text"
                      required
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                      className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">Expiration *</label>
                      <input
                        type="text"
                        required
                        value={formData.cardExp}
                        onChange={(e) => setFormData({ ...formData, cardExp: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#F8F3EA]/70 mb-1">CVC *</label>
                      <input
                        type="text"
                        required
                        value={formData.cardCvc}
                        onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-xs text-[#F8F3EA]"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-[#1A1A1A] rounded-lg border border-[#C9A45C]/20 flex items-start gap-2 text-[11px]">
                  <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                  <span className="text-[#F8F3EA]/70">
                    By clicking Place Order, I certify I am at least 21 years of age and agree to present government-issued photo ID upon adult delivery/pickup.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                >
                  <Lock className="w-4 h-4" />
                  <span>Place Order • ${total.toFixed(2)}</span>
                </button>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-5 bg-[#1A1A1A] p-5 rounded-xl border border-[#C9A45C]/20 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#C9A45C] pb-2 border-b border-[#C9A45C]/20">
                    Order Summary
                  </h3>

                  <div className="divide-y divide-[#C9A45C]/10 max-h-60 overflow-y-auto my-3 pr-1 space-y-2">
                    {cart.map((item) => (
                      <div key={item.product.id} className="pt-2 first:pt-0 flex justify-between text-xs">
                        <div>
                          <p className="font-semibold text-[#F8F3EA] line-clamp-1">{item.product.name}</p>
                          <p className="text-[10px] text-[#F8F3EA]/60">
                            Qty {item.quantity} {item.giftWrap ? '• Gift Box' : ''}
                          </p>
                        </div>
                        <span className="font-serif font-bold text-[#C9A45C]">
                          ${((item.product.price + (item.giftWrap ? 15 : 0)) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5 pt-3 border-t border-[#C9A45C]/20 text-xs font-sans">
                    <div className="flex justify-between text-[#F8F3EA]/70">
                      <span>Items Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#F8F3EA]/70">
                      <span>CA Tax (7.75%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#F8F3EA]/70">
                      <span>Delivery / Pickup</span>
                      <span>{shipping === 0 ? <span className="text-[#2E6F40] font-bold">FREE</span> : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="pt-2 border-t border-[#C9A45C]/30 flex justify-between text-base font-serif font-bold text-[#C9A45C]">
                      <span>Grand Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#24150F] p-3 rounded border border-[#C9A45C]/20 text-[11px] text-[#F8F3EA]/70 font-sans space-y-1">
                  <p className="font-medium text-[#C9A45C]">Boutique Direct Guarantee</p>
                  <p>All wine shipments are climate-controlled and packed in insulated foam crates to preserve vintage integrity.</p>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-8 space-y-6 max-w-lg mx-auto">
            <div className="w-20 h-20 bg-[#4A1018] border-2 border-[#C9A45C] rounded-full flex items-center justify-center text-[#C9A45C] mx-auto shadow-2xl">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#C9A45C] font-semibold">
                Order Confirmed #{orderId}
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#F8F3EA]">
                Thank You For Your Order
              </h2>
              <p className="text-xs text-[#F8F3EA]/80 font-sans leading-relaxed">
                We have received your order. A confirmation receipt and tracking details have been sent to{' '}
                <span className="text-[#C9A45C] font-semibold">{formData.email || 'your email'}</span>.
              </p>
            </div>

            <div className="bg-[#1A1A1A] p-4 rounded-xl border border-[#C9A45C]/30 text-xs text-left font-sans space-y-2">
              <div className="flex justify-between">
                <span className="text-[#C9A45C]">Fulfillment:</span>
                <span className="text-[#F8F3EA] font-semibold">
                  {fulfillment === 'pickup' ? 'Boutique Pickup (161 Silverado Trail)' : 'Express Climate Courier'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#C9A45C]">Estimated Readiness:</span>
                <span className="text-[#F8F3EA] font-semibold">
                  {fulfillment === 'pickup' ? 'Ready Today in 2 Hours' : 'Arriving in 1-2 Business Days'}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#C9A45C]/20 pt-2 font-bold">
                <span className="text-[#C9A45C]">Total Paid:</span>
                <span className="text-[#C9A45C]">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3 px-8 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg"
            >
              Return to Boutique Shop
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

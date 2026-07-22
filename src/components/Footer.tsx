import React, { useState } from 'react';
import { Wine, MapPin, Phone, Mail, Clock, ShieldCheck, Send, CheckCircle } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#F8F3EA] border-t border-[#C9A45C]/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C] flex items-center justify-center text-[#C9A45C]">
                <Wine className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-wider text-[#F8F3EA] block leading-none">
                  NAPA VALLEY
                </span>
                <span className="text-xs font-sans tracking-[0.25em] text-[#C9A45C] uppercase block mt-1 font-medium">
                  WINE & CIGAR
                </span>
              </div>
            </div>

            <p className="text-sm text-[#F8F3EA]/70 font-sans leading-relaxed max-w-md">
              Located at 161 Silverado Trail, Napa Valley Wine & Cigar represents an elevated destination combining rare Napa vintages, premium hand-rolled cigars, Spanish cedar humidors, and bespoke luxury gifting.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#C9A45C]">
              <ShieldCheck className="w-4 h-4" />
              <span>Licensed California Alcohol Retailer & Authorized Cigar Boutique</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#C9A45C] tracking-wide">
              Collections
            </h4>
            <ul className="space-y-2 text-sm text-[#F8F3EA]/80 font-sans">
              <li>
                <button
                  onClick={() => {
                    setActiveTab('wine');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Napa Valley Fine Wine
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('cigars');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Artisanal Cigar Boutique
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('accessories');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Cedar Humidors & Accessories
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('gifts');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Corporate & Luxury Gifts
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab('napa-experience');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#C9A45C] transition-colors cursor-pointer"
                >
                  Silverado Trail Visitor Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Store Info */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#C9A45C] tracking-wide">
              Visit Our Boutique
            </h4>
            <div className="space-y-2.5 text-sm text-[#F8F3EA]/80 font-sans">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <span>161 Silverado Trail<br />Napa, CA 94559, USA</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <a href="tel:707-253-8696" className="hover:text-[#C9A45C] transition-colors">
                  707-253-8696
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <a href="mailto:concierge@napavalleywineandcigar.com" className="hover:text-[#C9A45C] transition-colors">
                  concierge@napawinecigar.com
                </a>
              </p>
              <p className="flex items-start gap-2 pt-1">
                <Clock className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <span className="text-xs text-[#F8F3EA]/70">
                  Mon–Thu: 10AM–7PM<br />
                  Fri–Sat: 10AM–9PM<br />
                  Sun: 11AM–6PM
                </span>
              </p>
            </div>
          </div>

          {/* Newsletter Col */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-semibold text-[#C9A45C] tracking-wide">
              Napa Insider Club
            </h4>
            <p className="text-xs text-[#F8F3EA]/70 font-sans leading-relaxed">
              Subscribe to receive exclusive vineyard allocation alerts, rare cigar release drops, and invitations to private tasting events.
            </p>

            {subscribed ? (
              <div className="bg-[#4A1018] border border-[#C9A45C]/50 rounded-lg p-3 flex items-center gap-2 text-xs text-[#C9A45C]">
                <CheckCircle className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>Welcome to the Napa Valley Insider Club! Check your inbox for your welcome offer.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#24150F] border border-[#C9A45C]/40 rounded-lg px-3.5 py-2.5 text-xs text-[#F8F3EA] placeholder-[#F8F3EA]/40 focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-2.5 px-4 rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Join Insider Club</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#C9A45C]/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#F8F3EA]/50 font-sans">
          <div>
            © {new Date().getFullYear()} Napa Valley Wine & Cigar. All rights reserved. 161 Silverado Trail, Napa, CA 94559.
          </div>
          <div className="flex items-center gap-6 text-[#F8F3EA]/60">
            <span>Age 21+ Required</span>
            <span>•</span>
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

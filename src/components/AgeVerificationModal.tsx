import React, { useState, useEffect } from 'react';
import { ShieldCheck, Wine, Flame } from 'lucide-react';

export const AgeVerificationModal: React.FC = () => {
  const [isVerified, setIsVerified] = useState<boolean>(true);

  useEffect(() => {
    const verified = localStorage.getItem('napa_age_verified');
    if (!verified) {
      setIsVerified(false);
    }
  }, []);

  const handleVerify = (adult: boolean) => {
    if (adult) {
      localStorage.setItem('napa_age_verified', 'true');
      setIsVerified(true);
    } else {
      window.location.href = 'https://www.google.com';
    }
  };

  if (isVerified) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 transition-all duration-300">
      <div className="bg-[#24150F] text-[#F8F3EA] border border-[#C9A45C]/40 rounded-xl p-8 max-w-lg w-full text-center shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#4A1018]/50 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-[#C9A45C]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-center items-center gap-3 mb-4">
          <Wine className="w-8 h-8 text-[#C9A45C]" />
          <span className="text-[#C9A45C] font-serif text-2xl tracking-widest uppercase">NAPA VALLEY</span>
          <Flame className="w-8 h-8 text-[#C9A45C]" />
        </div>

        <h2 className="font-serif text-2xl md:text-3xl text-[#F8F3EA] font-semibold mb-2">
          Age Verification Required
        </h2>

        <p className="text-sm text-[#F8F3EA]/80 mb-6 font-sans leading-relaxed">
          In compliance with California state laws and federal regulations, you must be at least <span className="text-[#C9A45C] font-semibold">21 years of age</span> to view and purchase wine, cigars, and tobacco products from Napa Valley Wine & Cigar.
        </p>

        <div className="bg-[#1A1A1A] border border-[#C9A45C]/20 rounded-lg p-4 mb-6 text-left flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-[#C9A45C] shrink-0 mt-0.5" />
          <div className="text-xs text-[#F8F3EA]/70">
            <p className="font-medium text-[#F8F3EA] mb-0.5">Verified Boutique Experience</p>
            By entering, you confirm you are 21 years or older and legally eligible to purchase alcohol and tobacco in your jurisdiction.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => handleVerify(true)}
            className="flex-1 bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3.5 px-6 rounded-lg transition-all duration-200 tracking-wide uppercase text-sm shadow-md cursor-pointer"
          >
            I am 21 or Older
          </button>
          <button
            onClick={() => handleVerify(false)}
            className="flex-1 bg-transparent border border-[#F8F3EA]/30 hover:border-[#F8F3EA] text-[#F8F3EA]/70 hover:text-[#F8F3EA] font-medium py-3.5 px-6 rounded-lg transition-all duration-200 text-sm cursor-pointer"
          >
            Exit Site
          </button>
        </div>

        <p className="text-[11px] text-[#F8F3EA]/40 mt-6 font-sans">
          161 Silverado Trail, Napa, CA 94559 • 707-253-8696
        </p>
      </div>
    </div>
  );
};

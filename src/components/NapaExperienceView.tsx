import React, { useState } from 'react';
import { STORE_INFO, NEARBY_LANDMARKS } from '../data/napaGuide';
import { MapPin, Phone, Mail, Clock, Calendar, Users, Wine, Flame, CheckCircle, Navigation } from 'lucide-react';

export const NapaExperienceView: React.FC = () => {
  const [reserved, setReserved] = useState(false);
  const [resData, setResData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '2026-08-01',
    time: '2:00 PM',
    partySize: '2 Guests',
    interest: 'Wine & Cigar Pairing Experience',
  });

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    setReserved(true);
    setTimeout(() => setReserved(false), 8000);
  };

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-full opacity-20 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1000"
            alt="Silverado Trail Napa Valley"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="text-xs font-sans tracking-[0.2em] text-[#C9A45C] uppercase font-bold flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            161 Silverado Trail • Napa, California
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
            The Silverado Trail Experience
          </h1>
          <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
            Planning a trip to Napa Valley? Stop by our boutique on Silverado Trail for a personal tasting consultation, walk-in humidor tour, and relaxing outdoor patio session.
          </p>
        </div>
      </div>

      {/* Store Amenities Grid */}
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-[#C9A45C]">Boutique Amenities & Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-sans text-xs">
          {STORE_INFO.amenities.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#1A1A1A] border border-[#C9A45C]/20 rounded-xl p-4 flex items-center gap-3 text-[#F8F3EA]"
            >
              <div className="w-8 h-8 rounded-full bg-[#4A1018] border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                <Wine className="w-4 h-4" />
              </div>
              <span className="font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Map & Directions Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Map View */}
        <div className="lg:col-span-7 bg-[#1A1A1A] border border-[#C9A45C]/30 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#F8F3EA]">
                Boutique Location & Navigation
              </h3>
              <p className="text-xs text-[#C9A45C]">161 Silverado Trail, Napa, CA 94559</p>
            </div>

            <a
              href="https://maps.google.com/?q=161+Silverado+Trail+Napa+CA+94559"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] text-xs font-semibold uppercase tracking-wider py-2 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </div>

          {/* Styled Map Image Box */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#C9A45C]/20 bg-[#24150F]">
            <iframe
              title="Napa Valley Wine & Cigar Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3131.623192231201!2d-122.2858888!3d38.3005888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085061616161616%3A0x1616161616161616!2s161%20Silverado%20Trail%2C%20Napa%2C%20CA%2094559!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
              className="w-full h-full border-0 filter grayscale invert contrast-125 opacity-90"
              loading="lazy"
            />
            <div className="absolute bottom-3 left-3 bg-[#24150F]/90 border border-[#C9A45C]/50 px-3 py-1.5 rounded-lg text-[11px] text-[#C9A45C] font-semibold backdrop-blur-md">
              📍 161 Silverado Trail • Right off Highway 29 / Trancas St
            </div>
          </div>

          {/* Hours Box */}
          <div className="bg-[#24150F] p-4 rounded-xl border border-[#C9A45C]/20 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans text-center">
            {STORE_INFO.hours.map((h, i) => (
              <div key={i} className="space-y-0.5">
                <span className="text-[#C9A45C] font-semibold block">{h.days}</span>
                <span className="text-[#F8F3EA]/80">{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Landmarks Guide */}
        <div className="lg:col-span-5 bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-6 space-y-4">
          <h3 className="font-serif text-xl font-bold text-[#C9A45C] border-b border-[#C9A45C]/20 pb-2">
            Nearby Napa Valley Landmarks
          </h3>

          <div className="space-y-3 font-sans text-xs">
            {NEARBY_LANDMARKS.map((lm, idx) => (
              <div key={idx} className="bg-[#1A1A1A] p-3.5 rounded-xl border border-[#C9A45C]/15 space-y-1">
                <div className="flex justify-between items-start">
                  <span className="font-serif font-bold text-sm text-[#F8F3EA]">{lm.name}</span>
                  <span className="text-[10px] text-[#C9A45C] font-semibold bg-[#24150F] px-2 py-0.5 rounded">
                    {lm.distance}
                  </span>
                </div>
                <span className="text-[10px] uppercase text-[#C9A45C] block">{lm.category}</span>
                <p className="text-[#F8F3EA]/70">{lm.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Private Lounge Patio Reservation Form */}
      <div className="bg-[#1A1A1A] border border-[#C9A45C]/40 rounded-2xl p-8 max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#C9A45C] uppercase tracking-widest flex items-center justify-center gap-2">
            <Calendar className="w-4 h-4" />
            Silverado Lounge Reservation
          </span>
          <h3 className="font-serif text-3xl font-bold text-[#F8F3EA]">
            Reserve A Tasting Seat On Our Patio
          </h3>
          <p className="text-xs text-[#F8F3EA]/70 font-sans max-w-md mx-auto">
            Book a private table on our shaded garden patio. Enjoy personal wine flights and cigar pairing service with our master tobacconist.
          </p>
        </div>

        {reserved ? (
          <div className="bg-[#4A1018] border border-[#C9A45C] p-6 rounded-xl text-center space-y-2 text-xs">
            <CheckCircle className="w-8 h-8 text-[#C9A45C] mx-auto" />
            <h4 className="font-serif text-lg font-bold text-[#F8F3EA]">Reservation Inquiry Received</h4>
            <p className="text-[#F8F3EA]/80 font-sans">
              Thank you, {resData.name}. Our concierge at 161 Silverado Trail will call you at {resData.phone} to confirm your {resData.date} at {resData.time} reservation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleReservation} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
            <div>
              <label className="block text-[#C9A45C] font-semibold mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                value={resData.name}
                onChange={(e) => setResData({ ...resData, name: e.target.value })}
                placeholder="Eleanor Vance"
                className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <div>
              <label className="block text-[#C9A45C] font-semibold mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                value={resData.phone}
                onChange={(e) => setResData({ ...resData, phone: e.target.value })}
                placeholder="707-555-0199"
                className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <div>
              <label className="block text-[#C9A45C] font-semibold mb-1">Preferred Date *</label>
              <input
                type="date"
                required
                value={resData.date}
                onChange={(e) => setResData({ ...resData, date: e.target.value })}
                className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <div>
              <label className="block text-[#C9A45C] font-semibold mb-1">Preferred Time *</label>
              <select
                value={resData.time}
                onChange={(e) => setResData({ ...resData, time: e.target.value })}
                className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA]"
              >
                <option value="12:00 PM">12:00 PM</option>
                <option value="2:00 PM">2:00 PM</option>
                <option value="4:00 PM">4:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[#C9A45C] font-semibold mb-1">Party Size & Special Requests</label>
              <input
                type="text"
                value={resData.interest}
                onChange={(e) => setResData({ ...resData, interest: e.target.value })}
                placeholder="e.g. 4 Guests • Celebrating an anniversary with Opus One and Padrón cigars"
                className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg"
              >
                Request Patio Reservation
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

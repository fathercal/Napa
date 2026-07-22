import React, { useState } from 'react';
import { STORE_INFO } from '../data/napaGuide';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ShieldCheck } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Concierge Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 8000);
  };

  return (
    <div className="py-12 px-4 sm:px-8 max-w-7xl mx-auto space-y-12 text-[#F8F3EA]">
      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-sans tracking-[0.25em] text-[#C9A45C] uppercase font-bold">
          Get In Touch
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F8F3EA]">
          Contact Our Napa Concierge
        </h1>
        <div className="w-16 h-0.5 bg-[#C9A45C] mx-auto" />
        <p className="text-xs sm:text-sm text-[#F8F3EA]/80 font-sans leading-relaxed">
          Have questions about rare wine allocations, custom humidor engravings, corporate gift orders, or visiting our Silverado Trail lounge? We look forward to assisting you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Info Col */}
        <div className="lg:col-span-5 bg-[#24150F] border border-[#C9A45C]/30 rounded-2xl p-6 sm:p-8 space-y-6 font-sans">
          <h2 className="font-serif text-2xl font-bold text-[#C9A45C] border-b border-[#C9A45C]/20 pb-3">
            Boutique Information
          </h2>

          <div className="space-y-4 text-xs">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-[#F8F3EA] block">Store Location</span>
                <p className="text-[#F8F3EA]/80 leading-relaxed">
                  161 Silverado Trail<br />
                  Napa, CA 94559, United States
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-[#F8F3EA] block">Telephone</span>
                <a href="tel:707-253-8696" className="text-[#C9A45C] font-bold hover:underline">
                  707-253-8696
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif font-bold text-sm text-[#F8F3EA] block">Email Concierge</span>
                <a href="mailto:concierge@napawinecigar.com" className="text-[#C9A45C] hover:underline">
                  concierge@napawinecigar.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-2">
              <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C]/40 flex items-center justify-center text-[#C9A45C] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-serif font-bold text-sm text-[#F8F3EA] block">Operating Hours</span>
                {STORE_INFO.hours.map((h, i) => (
                  <p key={i} className="text-[#F8F3EA]/70">
                    <span className="text-[#C9A45C] font-semibold">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 bg-[#1A1A1A] rounded-xl border border-[#C9A45C]/20 flex items-center gap-2 text-xs text-[#C9A45C]">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>Licensed California Alcohol & Tobacco Boutique</span>
          </div>
        </div>

        {/* Contact Form Col */}
        <div className="lg:col-span-7 bg-[#1A1A1A] border border-[#C9A45C]/30 rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="font-serif text-2xl font-bold text-[#F8F3EA]">
            Send Us A Message
          </h2>

          {sent ? (
            <div className="bg-[#4A1018] border border-[#C9A45C] p-6 rounded-xl text-center space-y-2 text-xs font-sans">
              <CheckCircle className="w-8 h-8 text-[#C9A45C] mx-auto" />
              <h4 className="font-serif text-lg font-bold text-[#F8F3EA]">Message Received</h4>
              <p className="text-[#F8F3EA]/80">
                Thank you for reaching out, {contactData.name}. Our concierge team at 161 Silverado Trail will reply to {contactData.email} within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#C9A45C] font-semibold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                    placeholder="Charles Montgomery"
                    className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>

                <div>
                  <label className="block text-[#C9A45C] font-semibold mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                    placeholder="charles@example.com"
                    className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#C9A45C] font-semibold mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={contactData.phone}
                    onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                    placeholder="707-555-0199"
                    className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                  />
                </div>

                <div>
                  <label className="block text-[#C9A45C] font-semibold mb-1">Subject</label>
                  <select
                    value={contactData.subject}
                    onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                    className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA]"
                  >
                    <option value="General Concierge Inquiry">General Concierge Inquiry</option>
                    <option value="Corporate & Custom Engraving Orders">Corporate & Custom Engraving Orders</option>
                    <option value="Rare Vintage Cellar Allocation">Rare Vintage Cellar Allocation</option>
                    <option value="Patio Lounge Reservation">Patio Lounge Reservation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#C9A45C] font-semibold mb-1">Your Message *</label>
                <textarea
                  required
                  rows={5}
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                  placeholder="How can our Napa Valley team assist you?"
                  className="w-full bg-[#24150F] border border-[#C9A45C]/30 rounded px-3.5 py-2.5 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3.5 px-6 rounded-lg text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <Send className="w-4 h-4" />
                <span>Send Message to Napa Concierge</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

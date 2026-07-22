import React, { useState } from 'react';
import { Sparkles, X, Wine, Flame, Gift, Star, ArrowRight, Lightbulb, Loader2 } from 'lucide-react';
import { AIRecommendation } from '../types';

interface AISommelierModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecommendedProduct?: (productName: string) => void;
}

export const AISommelierModal: React.FC<AISommelierModalProps> = ({
  isOpen,
  onClose,
  onSelectRecommendedProduct,
}) => {
  if (!isOpen) return null;

  const [category, setCategory] = useState<'pairing' | 'wine' | 'cigar' | 'gift'>('pairing');
  const [query, setQuery] = useState('');
  const [budget, setBudget] = useState('Under $150');
  const [occasion, setOccasion] = useState('Celebration / Dinner Party');
  const [experienceLevel, setExperienceLevel] = useState('Connoisseur');
  const [preferences, setPreferences] = useState('Rich dark fruit, oak, full-bodied');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRecommendation | null>(null);

  const quickPrompts = [
    {
      label: 'Napa Cabernet & Maduro Cigar Pairing',
      cat: 'pairing' as const,
      q: 'Recommend a bold Napa Valley Cabernet Sauvignon under $150 paired with a rich Nicaraguan Maduro cigar for an evening patio smoke.',
    },
    {
      label: 'Rare Vintage Red for Cellar Collector',
      cat: 'wine' as const,
      q: 'Find a 95+ rated Oakville or Rutherford Red Wine suitable for aging 10+ years as a luxury gift.',
    },
    {
      label: 'Silky Smooth Cigar for Beginners',
      cat: 'cigar' as const,
      q: 'Recommend an approachable, mild-to-medium Dominican cigar with creamy notes of toasted almond and vanilla.',
    },
    {
      label: 'Executive Corporate Gift Set',
      cat: 'gift' as const,
      q: 'Suggest a $300 luxury corporate gift package combining a fine wine bottle, cigars, and custom cedar box.',
    },
  ];

  const handleGenerate = async (queryText?: string) => {
    const finalQuery = queryText || query || 'Suggest a fine wine and cigar combination.';
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          query: finalQuery,
          budget,
          occasion,
          experienceLevel,
          preferences,
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Error fetching AI recommendation:', err);
      // Fallback result
      setResult({
        recommendationTitle: 'Napa Valley Sommelier Reserve Selection',
        summary: 'Here is our hand-selected wine and cigar pairing from 161 Silverado Trail.',
        recommendations: [
          {
            name: 'Caymus Napa Valley Cabernet Sauvignon 2021',
            type: 'Red Wine (Cabernet Sauvignon)',
            price: '$98.00',
            notes: 'Plush cassis, black cherry, cacao, and warm French oak.',
            pairingAdvice: 'Pairs magnificently with a Padrón 1926 Maduro or grilled prime dry-aged ribeye.',
            rating: '95 Points',
          },
          {
            name: 'Padrón 1926 Anniversary Series No. 6 Maduro',
            type: 'Nicaraguan Full Maduro Cigar',
            price: '$38.00',
            notes: 'Aged 5 years. Rich dark chocolate, espresso, cedar, and black peppercorn.',
            pairingAdvice: 'Smoke after dinner alongside a glass of Caymus or Opus One.',
            rating: '97 Points',
          },
        ],
        expertTip: 'Allow wines to breathe for 45 minutes in a crystal decanter prior to tasting.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-[#24150F] text-[#F8F3EA] border border-[#C9A45C]/50 rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#1A1A1A] text-[#F8F3EA]/70 hover:text-[#C9A45C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#C9A45C]/20">
          <div className="w-10 h-10 rounded-full bg-[#4A1018] border border-[#C9A45C] flex items-center justify-center text-[#C9A45C] shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#F8F3EA] flex items-center gap-2">
              AI Sommelier & Master Tobacconist
            </h2>
            <p className="text-xs text-[#F8F3EA]/70 font-sans">
              Personalized recommendations powered by Gemini AI & 161 Silverado Trail expertise
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'pairing', label: 'Wine & Cigar Pairing', icon: Wine },
            { id: 'wine', label: 'Wine Discovery', icon: Wine },
            { id: 'cigar', label: 'Cigar Selection', icon: Flame },
            { id: 'gift', label: 'Luxury Gifting', icon: Gift },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCategory(tab.id as any)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#C9A45C] text-[#24150F] shadow-md'
                    : 'bg-[#1A1A1A] text-[#F8F3EA]/80 hover:bg-[#2A1A14] border border-[#C9A45C]/20'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="mb-6">
          <span className="text-[11px] uppercase tracking-wider text-[#C9A45C] font-semibold block mb-2 flex items-center gap-1">
            <Lightbulb className="w-3.5 h-3.5" />
            Quick Concierge Prompts:
          </span>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setCategory(p.cat);
                  setQuery(p.q);
                  handleGenerate(p.q);
                }}
                className="bg-[#1A1A1A] hover:bg-[#4A1018] text-[#F8F3EA]/80 hover:text-[#C9A45C] border border-[#C9A45C]/30 text-xs px-3 py-1.5 rounded-full transition-all cursor-pointer text-left"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans mb-6">
          <div>
            <label className="block text-[#C9A45C] font-semibold mb-1">Budget Range</label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
            >
              <option value="Under $50">Under $50</option>
              <option value="Under $150">Under $150</option>
              <option value="$150 - $350">$150 - $350</option>
              <option value="$350+ Ultra Reserve">$350+ Ultra Reserve</option>
            </select>
          </div>

          <div>
            <label className="block text-[#C9A45C] font-semibold mb-1">Occasion / Purpose</label>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
            >
              <option value="Celebration / Dinner Party">Celebration / Dinner Party</option>
              <option value="Milestone Anniversary">Milestone Anniversary</option>
              <option value="Executive Corporate Gift">Executive Corporate Gift</option>
              <option value="Casual Evening Relaxation">Casual Evening Relaxation</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[#C9A45C] font-semibold mb-1">Describe your taste or request</label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I enjoy bold Cabernet with notes of espresso, and dark cocoa Maduro cigars."
              className="w-full bg-[#1A1A1A] border border-[#C9A45C]/30 rounded px-3 py-2 text-[#F8F3EA] focus:outline-none focus:border-[#C9A45C]"
            />
          </div>
        </div>

        <button
          onClick={() => handleGenerate()}
          disabled={loading}
          className="w-full bg-[#C9A45C] hover:bg-[#b08d48] text-[#24150F] font-semibold py-3 px-6 rounded-lg text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl mb-6 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#24150F]" />
              <span>Consulting Master Sommelier & Tobacconist...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Get AI Recommendation</span>
            </>
          )}
        </button>

        {/* Result Area */}
        {result && (
          <div className="bg-[#1A1A1A] border border-[#C9A45C]/40 rounded-xl p-5 space-y-4 animate-fadeIn">
            <div className="border-b border-[#C9A45C]/20 pb-3">
              <span className="text-[10px] text-[#C9A45C] font-bold uppercase tracking-widest block">
                Napa Valley Concierge
              </span>
              <h3 className="font-serif text-xl font-bold text-[#F8F3EA]">
                {result.recommendationTitle}
              </h3>
              <p className="text-xs text-[#F8F3EA]/80 font-sans mt-1 leading-relaxed">
                {result.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {result.recommendations.map((rec, idx) => (
                <div key={idx} className="bg-[#24150F] p-4 rounded-lg border border-[#C9A45C]/20 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase text-[#C9A45C] font-semibold">{rec.type}</span>
                    <span className="text-xs font-serif font-bold text-[#C9A45C]">{rec.price}</span>
                  </div>
                  <h4 className="font-serif text-base font-semibold text-[#F8F3EA]">{rec.name}</h4>
                  <p className="text-xs text-[#F8F3EA]/80 font-sans">{rec.notes}</p>
                  <p className="text-[11px] text-[#C9A45C] font-medium pt-1 italic">
                    💡 {rec.pairingAdvice}
                  </p>
                  {rec.rating && (
                    <div className="flex items-center gap-1 text-[11px] text-[#C9A45C] font-bold pt-1">
                      <Star className="w-3.5 h-3.5 fill-[#C9A45C]" />
                      <span>{rec.rating}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {result.expertTip && (
              <div className="bg-[#4A1018] p-3 rounded-lg border border-[#C9A45C]/30 text-xs text-[#F8F3EA] flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#C9A45C] block">Sommelier Pro Tip:</span>
                  <span>{result.expertTip}</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

import { ArrowRight, Tag, ShieldCheck, Percent, RefreshCw, Gift } from 'lucide-react';
import { OFFERS, DealershipOffer } from '../data/bikes';

interface OffersSectionProps {
  onClaimOffer: (offer: DealershipOffer) => void;
}

export function OffersSection({ onClaimOffer }: OffersSectionProps) {
  const getOfferIcon = (index: number) => {
    switch (index) {
      case 0:
        return <RefreshCw className="w-5 h-5 text-[#C62828]" />;
      case 1:
        return <Percent className="w-5 h-5 text-[#C62828]" />;
      case 2:
        return <Gift className="w-5 h-5 text-[#C62828]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#C62828]" />;
    }
  };

  return (
    <section id="offers" className="py-24 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A743B] font-semibold mb-2">
            <Tag className="w-3.5 h-3.5" />
            <span>Seasonal Ownership Programs</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111111] font-heading tracking-tight mb-4">
            Ride More. Pay Less.
          </h2>
          <p className="text-sm text-[#52525B] leading-relaxed">
            Exclusive financial partnerships, trade-in valuations, and festival bonus schemes curated by KMB Kovai Motobikes.
          </p>
        </div>

        {/* 4 Premium Offer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFERS.map((offer, index) => (
            <div
              key={offer.id}
              className="bg-[#FAFAFA] hover:bg-white border border-[#E5E5E5] hover:border-[#D4D4D8] rounded-lg p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-md relative overflow-hidden"
            >
              {/* Subtle accent border line on top */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C62828]/40 to-transparent group-hover:via-[#C62828] transition-all" />

              <div>
                {/* Header row with icon & tag */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="w-10 h-10 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center">
                    {getOfferIcon(index)}
                  </div>
                  <span className="text-[11px] font-mono text-[#52525B] tracking-wider uppercase">
                    {offer.tag}
                  </span>
                </div>

                {/* Offer Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#111111] font-heading transition-colors">
                  {offer.title}
                </h3>
                
                {/* Subtitle */}
                <p className="text-xs sm:text-sm text-[#52525B] mt-1.5">
                  {offer.subtitle}
                </p>

                {/* Key Benefit Banner */}
                <div className="mt-5 p-3.5 bg-white border border-[#E5E5E5] rounded text-xs text-[#111111] font-medium leading-snug">
                  {offer.benefit}
                </div>
              </div>

              {/* Bottom Row: Validity & Claim Action */}
              <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="text-[11px] text-[#52525B] font-mono">
                  Code: <strong className="text-[#111111] tracking-wider font-semibold">{offer.code}</strong>
                </div>

                <button
                  onClick={() => onClaimOffer(offer)}
                  className="py-2 px-4 rounded bg-[#111111] hover:bg-[#C62828] text-white font-semibold uppercase tracking-wider text-[11px] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Claim Offer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Trade-in Value Assistance Banner */}
        <div className="mt-10 p-6 sm:p-8 bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-heading font-bold text-lg text-[#111111]">
              Looking to upgrade your existing ride?
            </h4>
            <p className="text-xs text-[#52525B] max-w-xl">
              Get an instant doorstep 30-point technical evaluation of your current bike and roll the valuation straight into your new down payment.
            </p>
          </div>
          <button
            onClick={() => onClaimOffer(OFFERS[0])}
            className="px-6 py-3 bg-[#C62828] hover:bg-[#B71C1C] text-white text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap cursor-pointer"
          >
            Request Free Valuation
          </button>
        </div>

      </div>
    </section>
  );
}

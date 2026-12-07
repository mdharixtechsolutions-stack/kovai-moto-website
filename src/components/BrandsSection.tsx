import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { BRANDS, BrandInfo } from '../data/bikes';

import hondaLogo from '../assets/brands-logo/Honda_Logo.svg.webp';
import tvsLogo from '../assets/brands-logo/tvs-motor_thumb.png';
import heroLogo from '../assets/brands-logo/Hero_MotoCorp-Logo.wine.svg';
import suzukiLogo from '../assets/brands-logo/suzuki-logo-png_seeklogo-134276.png';
import yamahaLogo from '../assets/brands-logo/2025-yamaha-new-logo-design.png';

interface BrandsSectionProps {
  selectedBrand: string;
  onSelectBrand: (brandName: string) => void;
}

const BRAND_LOGOS: Record<string, string> = {
  honda: hondaLogo,
  tvs: tvsLogo,
  hero: heroLogo,
  suzuki: suzukiLogo,
  yamaha: yamahaLogo,
};

// Official Brand Logos from src/assets/brands-logo
function BrandLogoIcon({ brandId, brandName }: { brandId: string; brandName: string }) {
  const logoSrc = BRAND_LOGOS[brandId];
  if (!logoSrc) return null;

  const isCompact = brandId === 'honda' || brandId === 'hero';

  return (
    <div className="h-11 px-3 py-1.5 rounded-lg bg-[#F8FAFC] flex items-center justify-center w-fit border border-[#E5E5E5] transition-transform duration-200 group-hover:scale-105">
      <img
        src={logoSrc}
        alt={`${brandName} official logo`}
        className={`${isCompact ? 'h-8 max-h-8' : 'h-6 max-h-6'} w-auto max-w-[125px] object-contain`}
        loading="lazy"
      />
    </div>
  );
}

const BRAND_BADGES: Record<string, string> = {
  honda: 'Activa & SP 125',
  tvs: 'Jupiter & iQube EV',
  hero: 'Splendor & HF Deluxe',
  suzuki: 'Access 125 & Avenis',
  yamaha: 'RayZR & FZ Series',
};

export function BrandsSection({ selectedBrand, onSelectBrand }: BrandsSectionProps) {
  return (
    <section id="brands" className="py-20 bg-white border-t border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <span className="w-4 h-[2px] bg-[#C62828]" />
              <span>Authorized Multi-Brand Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              India&apos;s Most Trusted Two-Wheeler Brands
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md">
            Explore ready-stock family scooters and high-mileage commuter bikes from Honda, TVS, Hero, Suzuki &amp; Yamaha in Coimbatore.
          </p>
        </div>

        {/* Brands Grid: 5 Balanced Responsive Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {BRANDS.map((brand: BrandInfo) => {
            const isSelected = selectedBrand.toLowerCase() === brand.name.toLowerCase();
            const badge = BRAND_BADGES[brand.id] || 'Popular Models';

            return (
              <button
                key={brand.id}
                onClick={() => onSelectBrand(isSelected ? 'All' : brand.name)}
                className={`group relative p-4 text-left rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between h-44 ${
                  isSelected
                    ? 'bg-[#FEF2F2] border-[#C62828] shadow-md shadow-[#C62828]/10 ring-1 ring-[#C62828]'
                    : 'bg-[#FAFAFA] border-[#E5E5E5] hover:bg-white hover:border-[#D4D4D8] hover:shadow-md'
                }`}
              >
                {/* Active Indicator */}
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#C62828] text-white flex items-center justify-center shadow">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}

                {/* Top: Logo Emblem */}
                <div>
                  <div className="h-10 flex items-center mb-3">
                    <BrandLogoIcon brandId={brand.id} brandName={brand.name} />
                  </div>
                  
                  {/* Origin Info */}
                  <div className="text-[11px] text-[#52525B] font-mono">
                    {brand.origin.split(',')[0]} · Est. {brand.founded}
                  </div>
                </div>

                {/* Bottom: Popular models pill & action */}
                <div className="pt-2.5 border-t border-[#E5E5E5] w-full">
                  <div className="text-[10px] text-[#C62828] font-semibold truncate mb-1">
                    {badge}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#52525B] group-hover:text-[#111111] transition-colors">
                    <span className="truncate text-[10px] italic">{brand.tagline}</span>
                    <ArrowRight className="w-3 h-3 shrink-0 text-[#C62828] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Reset / Filter State Banner */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#52525B] pt-4 border-t border-[#E5E5E5]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C62828]" />
            <span>
              {selectedBrand === 'All'
                ? `Showing complete multi-brand inventory (${BRANDS.length} Authorized Brands)`
                : `Filtering inventory exclusively for ${selectedBrand}`}
            </span>
          </div>
          {selectedBrand !== 'All' && (
            <button
              onClick={() => onSelectBrand('All')}
              className="text-[#C62828] hover:text-[#B71C1C] underline underline-offset-4 font-semibold cursor-pointer text-left sm:text-right"
            >
              Show all brands ({BRANDS.length}) →
            </button>
          )}
        </div>

      </div>
    </section>
  );
}

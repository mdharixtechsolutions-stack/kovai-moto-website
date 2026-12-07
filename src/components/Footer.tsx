import { ArrowUp, Phone, Mail, MapPin, Instagram, Youtube, Facebook, Twitter } from 'lucide-react';
import { BRANDS } from '../data/bikes';
import kmbLogo from '../assets/logo/kmb-logo.png';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectBrand: (brand: string) => void;
}

export function Footer({ onNavigateSection, onSelectBrand }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-[#E5E5E5] text-[#52525B] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand & Mission Statement (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center">
              <img
                src={kmbLogo}
                alt="KMB Kovai Motobikes"
                className="h-14 sm:h-16 w-auto max-w-[240px] object-contain"
              />
            </div>

            <p className="text-xs text-[#52525B] leading-relaxed max-w-sm">
              India&apos;s premier multi-brand motorcycle dealership. Bringing the world’s most exhilarating machines, transparent financing, and certified after-sales craftsmanship into one dedicated automotive sanctuary.
            </p>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-8 h-8 rounded bg-[#F4F4F5] border border-[#E5E5E5] hover:border-[#C62828] hover:text-[#C62828] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                aria-label="YouTube"
                className="w-8 h-8 rounded bg-[#F4F4F5] border border-[#E5E5E5] hover:border-[#C62828] hover:text-[#C62828] flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                className="w-8 h-8 rounded bg-[#F4F4F5] border border-[#E5E5E5] hover:border-[#C62828] hover:text-[#C62828] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                aria-label="X / Twitter"
                className="w-8 h-8 rounded bg-[#F4F4F5] border border-[#E5E5E5] hover:border-[#C62828] hover:text-[#C62828] flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-[#111111] text-xs uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateSection('hero')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Showroom Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('bikes')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Motorcycle Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('brands')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Partner Brands
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('new-arrivals')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  2026 New Arrivals
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('offers')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Ownership Offers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('brochures')}
                  className="hover:text-[#111111] transition-colors cursor-pointer text-emerald-700 font-medium"
                >
                  Download E-Brochures
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('test-ride')}
                  className="hover:text-[#111111] transition-colors cursor-pointer"
                >
                  Book Test Ride
                </button>
              </li>
            </ul>
          </div>

          {/* Brands Directory (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-[#111111] text-xs uppercase tracking-wider">
              Authorized Brands
            </h4>
            <div className="grid grid-cols-2 gap-1.5">
              {BRANDS.map((br) => (
                <button
                  key={br.id}
                  onClick={() => {
                    onSelectBrand(br.name);
                    onNavigateSection('bikes');
                  }}
                  className="text-left hover:text-[#111111] transition-colors truncate cursor-pointer"
                >
                  {br.name}
                </button>
              ))}
            </div>
          </div>

          {/* Showroom Contact Information (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-[#111111] text-xs uppercase tracking-wider">
              Contact & Hours
            </h4>
            <div className="space-y-2.5 text-xs text-[#52525B]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C62828] shrink-0 mt-0.5" />
                <span>100/100, Podanur Main Road, Opposite By Rasi Food, Coimbatore — 641023</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C62828] shrink-0" />
                <a href="tel:+917871099911" className="hover:text-[#C62828] font-semibold text-[#111111]">+91 78710 99911</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C62828] shrink-0" />
                <span>sales@kmb-kovaimotobikes.com</span>
              </div>
              <div className="pt-2 text-[11px] text-[#52525B] font-mono">
                Open Daily: 9:00 AM – 8:30 PM IST
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Back to top Bar */}
        <div className="mt-14 pt-8 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#52525B]">
          <div>
            © {new Date().getFullYear()} KMB Kovai Motobikes Dealership Network. All rights reserved. Ex-showroom prices subject to state taxes.
          </div>

          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-[#111111] transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#111111] transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#111111] hover:text-[#C62828] transition-colors cursor-pointer font-semibold"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}

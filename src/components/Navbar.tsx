import { useState, useEffect } from 'react';
import { Search, Phone, MessageSquare, Menu, X, ArrowRight, GitCompare } from 'lucide-react';
import { Bike } from '../data/bikes';
import kmbLogo from '../assets/logo/kmb-logo.png';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenEnquiry: (bike?: Bike) => void;
  comparisonList: Bike[];
  onOpenCompare: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({
  onOpenSearch,
  onOpenEnquiry,
  comparisonList,
  onOpenCompare,
  onNavigateSection,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Bikes', id: 'bikes' },
    { label: 'Brands', id: 'brands' },
    { label: 'Brochures', id: 'brochures' },
    { label: 'Featured', id: 'featured' },
    { label: 'New Arrivals', id: 'new-arrivals' },
    { label: 'Offers', id: 'offers' },
    { label: 'Why KMB', id: 'why-us' },
    { label: 'Test Ride', id: 'test-ride' },
    { label: 'Contact', id: 'location' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigateSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E5E5] py-2.5 sm:py-3 shadow-sm'
          : 'bg-white/85 backdrop-blur-md border-b border-[#E5E5E5]/60 py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo Zone */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleLinkClick('hero')}
              className="group flex items-center text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] rounded-md transition-transform duration-200 hover:scale-[1.02]"
              aria-label="KMB Kovai Motobikes Home"
            >
              <img
                src={kmbLogo}
                alt="KMB Kovai Motobikes"
                className="h-11 sm:h-13 md:h-14 w-auto max-w-[190px] sm:max-w-[240px] object-contain"
              />
            </button>
          </div>

          {/* Navigation Links Zone */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.slice(0, 7).map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-sm font-medium text-[#52525B] hover:text-[#111111] transition-colors duration-150 relative py-1 focus-visible:outline-none focus-visible:text-[#111111]"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions Zone */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Quick Search */}
            <button
              onClick={onOpenSearch}
              className="p-2 sm:px-3 sm:py-2 text-xs font-medium text-[#3F3F46] hover:text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#E4E4E7] rounded transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C62828]"
              aria-label="Search motorcycles"
            >
              <Search className="w-4 h-4 text-[#52525B]" />
              <span className="hidden md:inline text-xs text-[#52525B]">Search bikes...</span>
              <kbd className="hidden lg:inline text-[10px] bg-white px-1.5 py-0.5 border border-[#D4D4D8] rounded text-[#52525B]">⌘K</kbd>
            </button>

            {/* Compare Badge / Button */}
            {comparisonList.length > 0 && (
              <button
                onClick={onOpenCompare}
                className="relative px-3 py-2 text-xs font-semibold bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] border border-[#D4D4D8] rounded flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C62828]"
              >
                <GitCompare className="w-3.5 h-3.5 text-[#C62828]" />
                <span className="hidden sm:inline">Compare</span>
                <span className="w-4 h-4 bg-[#C62828] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {comparisonList.length}
                </span>
              </button>
            )}

            {/* WhatsApp / Quick Enquire Button */}
            <button
              onClick={() => onOpenEnquiry()}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#111111] bg-white hover:bg-[#F4F4F5] border border-[#D4D4D8] hover:border-[#A1A1AA] rounded transition-colors focus-visible:outline-none"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#C62828]" />
              <span>Enquire</span>
            </button>

            {/* Book Test Ride Action CTA */}
            <button
              onClick={() => handleLinkClick('test-ride')}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#C62828] hover:bg-[#B71C1C] rounded transition-all duration-150 flex items-center gap-1.5 shadow-md shadow-[#C62828]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
            >
              <span className="whitespace-nowrap">Test Ride</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-[#3F3F46] hover:text-[#111111] bg-[#F4F4F5] border border-[#E4E4E7] rounded focus-visible:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-[#E5E5E5] px-4 py-6 mt-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left py-2.5 px-3 rounded text-sm font-medium text-[#3F3F46] hover:text-[#111111] hover:bg-[#F4F4F5] transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E5E5E5] flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs text-[#52525B] px-1">
                <span>Showroom Helpline:</span>
                <a href="tel:+917871099911" className="text-[#111111] hover:text-[#C62828] flex items-center gap-1 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-[#C62828]" /> +91 78710 99911
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-2.5 px-4 text-xs font-semibold text-center uppercase tracking-wider text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#D4D4D8] rounded"
              >
                Send WhatsApp Enquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

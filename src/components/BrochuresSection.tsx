import { useState } from 'react';
import { FileText, Download, Send, CheckCircle2, Sparkles, ExternalLink, MessageSquare, Phone, ChevronRight } from 'lucide-react';
import { PRODUCT_BROCHURES, ProductBrochure, generateWhatsAppBrochureMessage, buildWhatsAppLink } from '../data/brochures';

import hondaLogo from '../assets/brands-logo/Honda_Logo.svg.webp';
import tvsLogo from '../assets/brands-logo/tvs-motor_thumb.png';
import heroLogo from '../assets/brands-logo/Hero_MotoCorp-Logo.wine.svg';
import suzukiLogo from '../assets/brands-logo/suzuki-logo-png_seeklogo-134276.png';
import yamahaLogo from '../assets/brands-logo/2025-yamaha-new-logo-design.png';

const BRAND_LOGOS: Record<string, string> = {
  honda: hondaLogo,
  tvs: tvsLogo,
  hero: heroLogo,
  suzuki: suzukiLogo,
  yamaha: yamahaLogo,
};

interface BrochuresSectionProps {
  onOpenEnquiry?: (brochure: ProductBrochure) => void;
}

export function BrochuresSection({ onOpenEnquiry }: BrochuresSectionProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [quickName, setQuickName] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const [quickBrochureId, setQuickBrochureId] = useState(PRODUCT_BROCHURES[0].id);
  const [dispatchedBrochure, setDispatchedBrochure] = useState<{
    brochure: ProductBrochure;
    name: string;
    phone: string;
    whatsappUrl: string;
  } | null>(null);

  const filteredBrochures = selectedBrand === 'All'
    ? PRODUCT_BROCHURES
    : PRODUCT_BROCHURES.filter((b) => b.brand.toLowerCase() === selectedBrand.toLowerCase());

  const handleQuickPunch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickPhone.trim()) return;

    const chosen = PRODUCT_BROCHURES.find((b) => b.id === quickBrochureId) || PRODUCT_BROCHURES[0];
    const msg = generateWhatsAppBrochureMessage(quickName, chosen, 'Brochure Download & Showroom Enquiry');
    const waUrl = buildWhatsAppLink(quickPhone, msg);

    // Save to localStorage for staff review
    try {
      const existing = JSON.parse(localStorage.getItem('kmb_punched_enquiries') || '[]');
      existing.unshift({
        name: quickName,
        phone: quickPhone,
        model: chosen.modelName,
        brand: chosen.brand,
        brochureFile: chosen.brochureFile,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('kmb_punched_enquiries', JSON.stringify(existing.slice(0, 50)));
    } catch {}

    setDispatchedBrochure({
      brochure: chosen,
      name: quickName,
      phone: quickPhone,
      whatsappUrl: waUrl,
    });

    // Auto-open WhatsApp in a new tab
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleDirectSend = (brochure: ProductBrochure) => {
    if (onOpenEnquiry) {
      onOpenEnquiry(brochure);
    } else {
      setQuickBrochureId(brochure.id);
      const element = document.getElementById('brochure-punch-bar');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  return (
    <section id="brochures" className="py-24 bg-[#FAFAFA] border-t border-b border-[#E5E5E5] relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#C62828]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C62828] font-bold mb-3">
              <FileText className="w-4 h-4" />
              <span>Official Manufacturer E-Brochures</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111111] font-heading tracking-tight">
              Get Product Brochures on WhatsApp
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-lg leading-relaxed">
            Download high-resolution official factory brochures for all Honda, Hero, Yamaha, Suzuki, and TVS models.
            Punch customer enquiry to receive the brochure &amp; thank you message on WhatsApp instantly.
          </p>
        </div>

        {/* Quick Enquiry Punching Banner */}
        <div id="brochure-punch-bar" className="bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-8 mb-14 shadow-md relative">
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="font-heading font-bold text-lg text-[#111111]">
              Instant Brochure &amp; Thank You WhatsApp Punching Hub
            </h3>
            <span className="text-[10px] bg-[#F4F4F5] text-[#52525B] px-2 py-0.5 rounded font-mono border border-[#E5E5E5]">
              Staff &amp; Customer Portal
            </span>
          </div>

          <form onSubmit={handleQuickPunch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#52525B] font-semibold mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. S. Karthik"
                value={quickName}
                onChange={(e) => setQuickName(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg px-3 py-2.5 text-xs text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#52525B] font-semibold mb-1">
                WhatsApp Mobile Number *
              </label>
              <input
                type="tel"
                required
                placeholder="10-digit number (e.g. 9876543210)"
                value={quickPhone}
                onChange={(e) => setQuickPhone(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg px-3 py-2.5 text-xs text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#52525B] font-semibold mb-1">
                Select Model Brochure *
              </label>
              <select
                value={quickBrochureId}
                onChange={(e) => setQuickBrochureId(e.target.value)}
                className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded-lg px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#C62828]"
              >
                {PRODUCT_BROCHURES.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.brand} {b.modelName} ({b.fileSize})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full h-10 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Punch &amp; Dispatch to WhatsApp</span>
              </button>
            </div>
          </form>

          {/* Helper note */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3.5 border-t border-[#E5E5E5] text-[11px] text-[#52525B]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Automated message includes personal thank you greeting, high-res PDF brochure link &amp; showroom offer details.
            </span>
            <span className="font-mono text-[#3F3F46]">
              KMB Dealership Podanur · 7871099911
            </span>
          </div>
        </div>

        {/* Brand Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {['All', 'Honda', 'Hero', 'Yamaha', 'Suzuki', 'TVS'].map((brand) => {
            const count = brand === 'All'
              ? PRODUCT_BROCHURES.length
              : PRODUCT_BROCHURES.filter((b) => b.brand.toLowerCase() === brand.toLowerCase()).length;
            const isSelected = selectedBrand === brand;

            return (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#C62828] text-white shadow-md shadow-[#C62828]/25'
                    : 'bg-white text-[#52525B] hover:bg-[#F4F4F5] hover:text-[#111111] border border-[#E5E5E5]'
                }`}
              >
                <span>{brand}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-[#F4F4F5] text-[#52525B]'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Brochures Grid: 16 Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredBrochures.map((brochure) => {
            const logo = BRAND_LOGOS[brochure.brandId];

            return (
              <div
                key={brochure.id}
                className="group bg-white border border-[#E5E5E5] rounded-xl p-5 hover:border-[#D4D4D8] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Brand Badge & Category */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="h-8 px-2.5 py-1 rounded bg-[#F8FAFC] border border-[#E5E5E5] flex items-center justify-center">
                      {logo && (
                        <img
                          src={logo}
                          alt={brochure.brand}
                          className="h-5 max-h-5 w-auto max-w-[80px] object-contain"
                          loading="lazy"
                        />
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-[#52525B] bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E5E5E5]">
                      {brochure.category}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h4 className="font-heading font-bold text-base text-[#111111] mb-1 group-hover:text-[#C62828] transition-colors">
                    {brochure.modelName}
                  </h4>
                  <p className="text-[11px] text-[#52525B] line-clamp-2 mb-3 leading-relaxed">
                    {brochure.tagline}
                  </p>

                  {/* Specs Quick Pills */}
                  <div className="flex items-center gap-2 mb-3 text-[10px] font-mono text-[#3F3F46]">
                    <span className="bg-[#F4F4F5] px-2 py-0.5 rounded border border-[#E5E5E5]">
                      {brochure.engineCc}
                    </span>
                    <span className="bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-emerald-700 font-semibold">
                      {brochure.mileage}
                    </span>
                  </div>

                  {/* Feature Highlights */}
                  <ul className="space-y-1.5 mb-4 text-[11px] text-[#52525B]">
                    {brochure.highlights.slice(0, 2).map((h, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 line-clamp-1">
                        <span className="text-[#C62828] font-bold mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Actions */}
                <div className="pt-3.5 border-t border-[#E5E5E5] space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-[#52525B] font-mono mb-1">
                    <span>PDF E-Brochure</span>
                    <span className="text-[#9A743B] font-semibold">{brochure.fileSize}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {/* View/Download PDF */}
                    <a
                      href={brochure.brochureFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-2 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] text-[11px] font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#D4D4D8]"
                    >
                      <Download className="w-3 h-3 text-[#C62828]" />
                      <span>View PDF</span>
                    </a>

                    {/* WhatsApp Punch */}
                    <button
                      type="button"
                      onClick={() => handleDirectSend(brochure)}
                      className="px-2.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Send className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Dispatched Confirmation Modal */}
      {dispatchedBrochure && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-white border border-[#E5E5E5] rounded-2xl p-6 sm:p-7 shadow-2xl relative">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold text-[#111111] text-center font-heading mb-1">
              Brochure Dispatched to WhatsApp!
            </h3>
            <p className="text-xs text-[#52525B] text-center mb-5">
              Thank you message and the official e-brochure link for{' '}
              <strong className="text-[#111111]">{dispatchedBrochure.brochure.brand} {dispatchedBrochure.brochure.modelName}</strong>{' '}
              are prepared for <strong className="text-[#111111]">{dispatchedBrochure.name}</strong> ({dispatchedBrochure.phone}).
            </p>

            <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-4 text-xs font-mono mb-5 space-y-2">
              <div className="flex justify-between">
                <span className="text-[#52525B]">Customer:</span>
                <span className="text-[#111111] font-semibold">{dispatchedBrochure.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52525B]">WhatsApp:</span>
                <span className="text-[#111111]">{dispatchedBrochure.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52525B]">Vehicle:</span>
                <span className="text-[#C62828] font-semibold">{dispatchedBrochure.brochure.modelName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52525B]">Brochure:</span>
                <span className="text-emerald-700 font-semibold">{dispatchedBrochure.brochure.fileSize} (Hosted)</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={dispatchedBrochure.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Open in WhatsApp Again</span>
              </a>

              <a
                href={dispatchedBrochure.brochure.brochureFile}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] text-xs font-medium rounded-lg transition-colors flex items-center justify-center gap-1.5 border border-[#D4D4D8]"
              >
                <Download className="w-3.5 h-3.5 text-[#C62828]" />
                <span>Direct Open / Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => setDispatchedBrochure(null)}
                className="w-full py-2 text-xs text-[#52525B] hover:text-[#111111] transition-colors cursor-pointer"
              >
                Done / Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

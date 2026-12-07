import { MapPin, Phone, MessageSquare, Mail, Clock, Navigation, ExternalLink } from 'lucide-react';

interface LocationSectionProps {
  onOpenEnquiry: () => void;
}

export function LocationSection({ onOpenEnquiry }: LocationSectionProps) {
  return (
    <section id="location" className="py-24 bg-[#FAFAFA] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <MapPin className="w-3.5 h-3.5 text-[#C62828]" />
              <span>Coimbatore Experience Center</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              Visit KMB Kovai Motobikes
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md">
            Step into Coimbatore’s premier multi-brand two-wheeler showroom. Explore 80+ ready-stock family scooters, commuter bikes, and smart EVs with family test-ride tracks.
          </p>
        </div>

        {/* Content Grid: Contact Cards & Stylized Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Contact & Hours (5 cols) */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            {/* Address Card */}
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-6 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#C62828] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-[#111111] text-base">
                    KMB Kovai Motobikes Flagship Showroom
                  </h3>
                  <p className="text-xs text-[#52525B] mt-1.5 leading-relaxed">
                    100/100, Podanur Main Road, Opposite By Rasi Food, Coimbatore, Tamil Nadu — 641023
                  </p>
                  <a
                    href="https://maps.google.com/?q=100/100,+Podanur+Main+Road,+Coimbatore+-+641023"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#C62828] font-semibold hover:underline mt-3"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-6 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#C62828] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-[#111111] text-base">
                    Showroom Timings
                  </h3>
                  <div className="mt-2 space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#3F3F46]">
                      <span>Monday – Saturday</span>
                      <strong className="text-[#111111] font-mono">9:00 AM – 8:30 PM</strong>
                    </div>
                    <div className="flex justify-between text-[#3F3F46]">
                      <span>Sunday</span>
                      <strong className="text-[#111111] font-mono">9:30 AM – 7:30 PM</strong>
                    </div>
                    <div className="pt-1.5 border-t border-[#E5E5E5] text-[11px] text-[#52525B]">
                      Same-day delivery &amp; Spot TN RTO paper work open 7 days a week.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp actions */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+917871099911"
                className="p-4 bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] rounded-lg flex flex-col items-center justify-center text-center transition-colors group shadow-xs"
              >
                <Phone className="w-5 h-5 text-[#C62828] mb-1.5 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] text-[#52525B] uppercase tracking-wider block">Call Showroom</span>
                <span className="text-xs font-bold text-[#111111] mt-0.5">+91 78710 99911</span>
              </a>

              <a
                href="https://wa.me/917871099911?text=Hi%20KMB%20Kovai%20Motobikes,%20I%20am%20interested%20in%20buying%20a%20two-wheeler"
                target="_blank"
                rel="noreferrer"
                className="p-4 bg-white hover:bg-[#F4F4F5] border border-[#E5E5E5] rounded-lg flex flex-col items-center justify-center text-center transition-colors group cursor-pointer shadow-xs"
              >
                <MessageSquare className="w-5 h-5 text-[#25D366] mb-1.5 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] text-[#52525B] uppercase tracking-wider block">WhatsApp Helpline</span>
                <span className="text-xs font-bold text-[#111111] mt-0.5">78710 99911</span>
              </a>
            </div>

          </div>

          {/* Right Column: Stylized Automotive Map Preview (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5E5] rounded-lg overflow-hidden flex flex-col shadow-xs">
            {/* Map Canvas Mock with clean light aesthetics */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] bg-[#F4F4F5] overflow-hidden flex items-center justify-center">
              {/* Light cartographic grid lines simulation */}
              <div className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage: 'radial-gradient(#C62828 1px, transparent 1px), radial-gradient(#A1A1AA 1px, #F4F4F5 1px)',
                  backgroundSize: '24px 24px',
                  backgroundPosition: '0 0, 12px 12px'
                }}
              />

              {/* Road vectors simulation */}
              <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-50,200 Q200,100 500,280 T900,150" fill="none" stroke="#9CA3AF" strokeWidth="4" />
                <path d="M200,0 L250,500" fill="none" stroke="#D1D5DB" strokeWidth="3" />
                <path d="M450,-50 L380,450" fill="none" stroke="#C62828" strokeWidth="2" strokeDasharray="6,4" />
                <circle cx="410" cy="220" r="80" fill="none" stroke="#D4D4D8" strokeWidth="1" />
              </svg>

              {/* Central Dealership Pin */}
              <div className="relative z-10 flex flex-col items-center animate-bounce duration-1000">
                <div className="w-12 h-12 rounded-full bg-[#C62828] text-white flex items-center justify-center shadow-xl shadow-[#C62828]/40 ring-4 ring-white">
                  <Navigation className="w-6 h-6 fill-white" />
                </div>
                <div className="mt-2 bg-white border border-[#E5E5E5] px-3 py-1 rounded text-xs font-heading font-extrabold text-[#111111] shadow-md">
                  KMB KOVAI MOTOBIKES
                </div>
              </div>

              {/* Distance markers */}
              <div className="absolute bottom-4 left-4 bg-white/95 border border-[#E5E5E5] rounded p-2.5 text-[11px] font-mono text-[#3F3F46] backdrop-blur-sm shadow-xs">
                <div>Podanur Main Road · Opposite By Rasi Food</div>
                <div className="text-[#52525B] text-[10px] mt-0.5">Coimbatore — 641023 · Free Parking Available</div>
              </div>
            </div>

            {/* Bottom Map Bar */}
            <div className="p-4 bg-white border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#52525B]">
                <Mail className="w-4 h-4 text-[#C62828]" />
                <span>sales@kmb-kovaimotobikes.com</span>
              </div>
              <a
                href="https://maps.google.com/?q=100/100,+Podanur+Main+Road,+Coimbatore+-+641023"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-[#111111] hover:bg-[#C62828] text-white font-semibold rounded text-center transition-colors"
              >
                Get Directions to Showroom →
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

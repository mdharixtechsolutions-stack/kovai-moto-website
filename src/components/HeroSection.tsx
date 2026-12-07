import { ArrowRight, ShieldCheck, Award, Zap, Fuel, RefreshCw, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  onExploreBikes: () => void;
  onViewBrands: () => void;
  onBookTestRide: () => void;
}

export function HeroSection({ onExploreBikes, onViewBrands, onBookTestRide }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA] pt-20">
      {/* Background Studio Image featuring Family Scooter / Bike in Showroom */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/family_scooter_hero.jpg"
          alt="Family Scooter & Commuter Bikes at KMB Kovai Motobikes Showroom"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out brightness-[1.03] contrast-[1.04]"
          referrerPolicy="no-referrer"
        />
        {/* Measured light scrim gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-[#FAFAFA]/75 to-white/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFA]/95 via-[#FAFAFA]/80 to-white/20" />
        {/* Subtle red spotlight glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#C62828]/8 blur-[140px] pointer-events-none" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full flex flex-col justify-between min-h-[calc(100vh-5rem)]">
        
        {/* Top Kicker & Main Headline */}
        <div className="max-w-3xl mt-auto">
          {/* Natural editorial kicker */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex items-center gap-2.5 sm:gap-3 text-xs tracking-widest uppercase font-semibold text-[#52525B] mb-4 flex-wrap"
          >
            <span className="w-6 h-[2px] bg-[#C62828]" />
            <span className="text-[#111111] font-bold">KMB Kovai Motobikes</span>
            <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
            <span className="text-[#C62828]">Coimbatore, Tamil Nadu</span>
            <span aria-hidden="true" className="text-[#A1A1AA]">·</span>
            <span>Multi-Brand Showroom</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] leading-[1.12] font-heading mb-6"
            style={{ textWrap: 'balance' }}
          >
            Coimbatore&apos;s Best <br />
            <span className="text-[#C62828]">Family Bikes &amp; Scooters.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="text-sm sm:text-base lg:text-lg text-[#3F3F46] max-w-2xl font-normal leading-relaxed mb-8"
          >
            Explore Activa, Jupiter, Splendor, Access, Shine, and Smart EVs from Honda, TVS, Hero &amp; Suzuki under one roof. Enjoy instant Tamil Nadu RTO registration, spot exchange bonus, and easy EMI starting at just ₹1,999*.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <button
              onClick={onExploreBikes}
              className="px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-white bg-[#C62828] hover:bg-[#B71C1C] rounded transition-all duration-150 flex items-center gap-2.5 shadow-lg shadow-[#C62828]/25 cursor-pointer"
            >
              <span>Explore Scooters &amp; Bikes</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onViewBrands}
              className="px-5 sm:px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#111111] hover:text-[#C62828] bg-white/90 hover:bg-white border border-[#D4D4D8] hover:border-[#A1A1AA] rounded transition-all duration-150 flex items-center gap-2 cursor-pointer backdrop-blur-sm shadow-sm"
            >
              <span>Top Brands</span>
            </button>

            <button
              onClick={onBookTestRide}
              className="text-xs sm:text-sm font-medium text-[#3F3F46] hover:text-[#111111] underline underline-offset-8 transition-colors px-2 py-2 cursor-pointer"
            >
              Book Free Kovai Test Ride →
            </button>
          </motion.div>
        </div>

        {/* Bottom Proof Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
          className="mt-12 sm:mt-16 pt-8 border-t border-[#E4E4E7] grid grid-cols-2 md:grid-cols-4 gap-6 text-[#52525B]"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-white border border-[#E4E4E7] text-[#C62828] shadow-xs">
              <Fuel className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[#111111] font-bold text-base font-heading">65+ kmpl</div>
              <div className="text-[11px] text-[#52525B]">High Mileage Guarantee</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-white border border-[#E4E4E7] text-[#C62828] shadow-xs">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[#111111] font-bold text-base font-heading">₹1,999*</div>
              <div className="text-[11px] text-[#52525B]">Lowest Down Payment</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-white border border-[#E4E4E7] text-[#C62828] shadow-xs">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[#111111] font-bold text-base font-heading">Spot Exchange</div>
              <div className="text-[11px] text-[#52525B]">Best Resale for Any Old Bike</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2 rounded bg-white border border-[#E4E4E7] text-[#C62828] shadow-xs">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[#111111] font-bold text-base font-heading">TN-37/38 Ready</div>
              <div className="text-[11px] text-[#52525B]">Same-Day RTO &amp; Delivery</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

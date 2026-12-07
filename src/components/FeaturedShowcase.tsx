import { useState } from 'react';
import { ArrowLeft, ArrowRight, Gauge, Zap, Compass, Fuel, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Bike } from '../data/bikes';

interface FeaturedShowcaseProps {
  featuredBikes: Bike[];
  onSelectBike: (bike: Bike) => void;
  onBookTestRide: (bike: Bike) => void;
}

export function FeaturedShowcase({ featuredBikes, onSelectBike, onBookTestRide }: FeaturedShowcaseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!featuredBikes.length) return null;

  const currentBike = featuredBikes[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredBikes.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredBikes.length) % featuredBikes.length);
  };

  return (
    <section id="featured" className="py-24 bg-[#F4F4F5] overflow-hidden border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Carousel Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <span className="w-4 h-[2px] bg-[#C62828]" />
              <span>Coimbatore Best Sellers</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              Top Family Scooters &amp; Commuter Bikes
            </h2>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#52525B] font-mono tabular-nums mr-2">
              0{currentIndex + 1} / 0{featuredBikes.length}
            </span>
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:border-[#C62828] shadow-xs"
              aria-label="Previous featured motorcycle"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:border-[#C62828] shadow-xs"
              aria-label="Next featured motorcycle"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Featured Showcase Main Card */}
        <div className="relative bg-white border border-[#E5E5E5] rounded-lg overflow-hidden shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBike.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Motorcycle Visual Side (Left 7 cols on Desktop) */}
              <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] lg:min-h-[540px] bg-[#F8FAFC] flex items-center justify-center p-6 sm:p-10 overflow-hidden">
                {/* Radial ambient lighting */}
                <div className="absolute inset-0 bg-radial from-[#C62828]/5 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-4 left-6 text-xs font-mono uppercase tracking-widest text-[#52525B]">
                  Studio Angle 01 · {currentBike.category} Class
                </div>
                
                {/* Large Motorcycle Image */}
                <img
                  src={currentBike.image}
                  alt={`${currentBike.brand} ${currentBike.name}`}
                  className="relative z-10 w-full h-full max-h-[440px] object-cover rounded shadow-md transition-transform duration-700 hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />

                {/* Brand watermark badge */}
                <div className="absolute bottom-4 left-6 text-xs text-[#71717A] font-mono">
                  {currentBike.brand.toUpperCase()} MOTOR CORPORATION
                </div>
              </div>

              {/* Technical Information Side (Right 5 cols on Desktop) */}
              <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E5E5E5] bg-white">
                <div>
                  {/* Brand & Category Kicker */}
                  <div className="flex items-center justify-between text-xs text-[#52525B] font-medium mb-2">
                    <span className="uppercase tracking-widest text-[#9A743B] font-semibold">
                      {currentBike.brand}
                    </span>
                    <span className="text-[#52525B]">
                      {currentBike.category} Series
                    </span>
                  </div>

                  {/* Bike Title */}
                  <h3 className="text-2xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight leading-tight">
                    {currentBike.name}
                  </h3>

                  {/* Tagline */}
                  <p className="text-xs sm:text-sm text-[#52525B] mt-2 italic">
                    &ldquo;{currentBike.tagline}&rdquo;
                  </p>

                  {/* Pricing */}
                  <div className="mt-5 py-3 border-y border-[#E5E5E5] flex items-baseline justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-[#52525B]">Starting Ex-Showroom</div>
                      <div className="text-2xl sm:text-3xl font-extrabold text-[#111111] font-heading tabular-nums mt-0.5">
                        {currentBike.priceDisplay}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] uppercase tracking-wider text-[#52525B]">Est. On-Road</div>
                      <div className="text-sm font-semibold text-[#3F3F46] tabular-nums mt-0.5">
                        ₹ {(currentBike.onRoadPriceEst / 100000).toFixed(2)} Lakh
                      </div>
                    </div>
                  </div>

                  {/* Specification Grid (Clean unboxed tabular numbers) */}
                  <div className="grid grid-cols-2 gap-4 my-6">
                    <div className="p-3 bg-[#FAFAFA] rounded border border-[#E5E5E5]">
                      <div className="text-[11px] text-[#52525B] uppercase tracking-wider">Displacement</div>
                      <div className="text-base sm:text-lg font-bold text-[#111111] tabular-nums font-heading mt-0.5">
                        {currentBike.engineCc} cc
                      </div>
                    </div>

                    <div className="p-3 bg-[#FAFAFA] rounded border border-[#E5E5E5]">
                      <div className="text-[11px] text-[#52525B] uppercase tracking-wider">Max Output</div>
                      <div className="text-base sm:text-lg font-bold text-[#111111] tabular-nums font-heading mt-0.5 truncate">
                        {currentBike.power.split('@')[0]}
                      </div>
                    </div>

                    <div className="p-3 bg-[#FAFAFA] rounded border border-[#E5E5E5]">
                      <div className="text-[11px] text-[#52525B] uppercase tracking-wider">Peak Torque</div>
                      <div className="text-base sm:text-lg font-bold text-[#111111] tabular-nums font-heading mt-0.5 truncate">
                        {currentBike.torque.split('@')[0]}
                      </div>
                    </div>

                    <div className="p-3 bg-[#FAFAFA] rounded border border-[#E5E5E5]">
                      <div className="text-[11px] text-[#52525B] uppercase tracking-wider">Mileage</div>
                      <div className="text-base sm:text-lg font-bold text-[#111111] tabular-nums font-heading mt-0.5">
                        {currentBike.mileage}
                      </div>
                    </div>
                  </div>

                  {/* Description preview */}
                  <p className="text-xs text-[#52525B] leading-relaxed line-clamp-2 mb-6">
                    {currentBike.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-[#E5E5E5]">
                  <button
                    onClick={() => onSelectBike(currentBike)}
                    className="w-full sm:w-auto flex-1 py-3 px-5 text-xs font-semibold uppercase tracking-wider text-white bg-[#C62828] hover:bg-[#B71C1C] rounded transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Explore This Bike</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onBookTestRide(currentBike)}
                    className="w-full sm:w-auto py-3 px-5 text-xs font-semibold uppercase tracking-wider text-[#111111] hover:text-[#C62828] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#D4D4D8] rounded transition-colors cursor-pointer text-center"
                  >
                    Book Test Ride
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Quick model selector thumbnails underneath */}
        <div className="mt-6 flex items-center gap-3 overflow-x-auto pb-2 hide-scrollbar">
          {featuredBikes.map((bike, idx) => (
            <button
              key={bike.id}
              onClick={() => setCurrentIndex(idx)}
              className={`px-4 py-2.5 rounded text-xs font-medium whitespace-nowrap transition-all border cursor-pointer flex items-center gap-2.5 ${
                idx === currentIndex
                  ? 'bg-white border-[#C62828] text-[#111111] shadow-sm'
                  : 'bg-white/70 border-[#E5E5E5] text-[#52525B] hover:text-[#111111] hover:border-[#D4D4D8]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${idx === currentIndex ? 'bg-[#C62828]' : 'bg-[#A1A1AA]'}`} />
              <span className="font-semibold">{bike.name}</span>
              <span className="text-[10px] text-[#71717A]">({bike.brand})</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

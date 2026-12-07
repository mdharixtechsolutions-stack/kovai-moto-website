import { useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { Bike } from '../data/bikes';

interface NewArrivalsSectionProps {
  newArrivals: Bike[];
  onSelectBike: (bike: Bike) => void;
  onEnquireBike: (bike: Bike) => void;
}

export function NewArrivalsSection({ newArrivals, onSelectBike, onEnquireBike }: NewArrivalsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 380;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="new-arrivals" className="py-24 bg-[#F4F4F5] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C62828] font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Latest 2026 Models in Coimbatore</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              2026 New Scooters &amp; Bikes
            </h2>
          </div>

          {/* Scroll Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Scroll new arrivals left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded border border-[#D4D4D8] bg-white hover:bg-[#F4F4F5] text-[#111111] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Scroll new arrivals right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Cards Scrollable Track */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 pt-2 hide-scrollbar snap-x snap-mandatory"
        >
          {newArrivals.map((bike) => (
            <div
              key={bike.id}
              className="snap-start shrink-0 w-[300px] sm:w-[350px] bg-white hover:bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#D4D4D8] rounded-lg overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md group"
            >
              {/* Image Container with NEW indicator */}
              <div className="relative aspect-[16/10] bg-[#F8FAFC] overflow-hidden">
                <img
                  src={bike.image}
                  alt={`${bike.brand} ${bike.name}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                
                {/* Clean Editorial NEW Marker */}
                <div className="absolute top-3 left-3 bg-[#C62828] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                  NEW 2026
                </div>

                <div className="absolute bottom-2 left-4 text-xs font-semibold text-white">
                  {bike.brand}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#111111] font-heading">
                    {bike.name}
                  </h3>
                  <p className="text-xs text-[#52525B] mt-1 line-clamp-1 italic">
                    {bike.tagline}
                  </p>

                  {/* Spec Row */}
                  <div className="mt-4 py-2.5 border-y border-[#E5E5E5] flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-[#52525B] uppercase block">Displacement</span>
                      <span className="font-semibold text-[#111111] tabular-nums">{bike.engineCc} cc</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#52525B] uppercase block">Power</span>
                      <span className="font-semibold text-[#111111] tabular-nums">{bike.power.split('@')[0]}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#52525B] uppercase block">Mileage</span>
                      <span className="font-semibold text-[#111111] tabular-nums">{bike.mileage}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-4">
                    <span className="text-[10px] text-[#52525B] uppercase block">Starting Price</span>
                    <span className="text-lg font-bold text-[#111111] font-heading tabular-nums">
                      {bike.priceDisplay}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 pt-3 border-t border-[#E5E5E5] flex items-center gap-2">
                  <button
                    onClick={() => onSelectBike(bike)}
                    className="flex-1 py-2 px-3 text-xs font-semibold uppercase tracking-wider text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#D4D4D8] rounded transition-colors text-center cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onEnquireBike(bike)}
                    className="py-2 px-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#C62828] hover:bg-[#B71C1C] rounded transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

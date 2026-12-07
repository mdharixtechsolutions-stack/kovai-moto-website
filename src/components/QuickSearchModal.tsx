import { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Zap } from 'lucide-react';
import { BIKES, Bike } from '../data/bikes';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBike: (bike: Bike) => void;
}

export function QuickSearchModal({ isOpen, onClose, onSelectBike }: QuickSearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle modal if user presses Cmd+K
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = query.trim()
    ? BIKES.filter(
        (b) =>
          b.name.toLowerCase().includes(query.toLowerCase()) ||
          b.brand.toLowerCase().includes(query.toLowerCase()) ||
          b.category.toLowerCase().includes(query.toLowerCase())
      )
    : BIKES.slice(0, 5); // default show top popular bikes

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-20 p-4 animate-in fade-in duration-150">
      <div className="relative w-full max-w-2xl bg-white border border-[#E5E5E5] rounded-xl shadow-2xl overflow-hidden">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#E5E5E5] flex items-center gap-3 bg-[#FAFAFA]">
          <Search className="w-5 h-5 text-[#52525B] shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search scooters, family bikes, Activa, Jupiter, Splendor, Access..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-[#111111] placeholder-[#71717A] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded bg-[#E4E4E7] text-[#52525B] hover:text-[#111111]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          <div className="px-3 py-1.5 text-[11px] font-mono text-[#52525B] uppercase tracking-wider">
            {query.trim() ? `Search Results (${results.length})` : 'Popular Showroom Models'}
          </div>

          {results.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#52525B]">
              No bikes match &ldquo;{query}&rdquo;. Try another term.
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((bike) => (
                <button
                  key={bike.id}
                  onClick={() => {
                    onSelectBike(bike);
                    onClose();
                  }}
                  className="w-full p-3 rounded-lg hover:bg-[#F4F4F5] transition-colors flex items-center justify-between text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={bike.image}
                      alt={bike.name}
                      className="w-12 h-10 object-cover rounded bg-[#F4F4F5]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-heading font-bold text-sm text-[#111111]">
                        {bike.name}
                      </div>
                      <div className="text-[11px] text-[#52525B]">
                        {bike.brand} · {bike.category} · {bike.engineCc} cc
                      </div>
                    </div>
                  </div>

                  <div className="text-right flex items-center gap-3">
                    <span className="font-heading font-extrabold text-sm text-[#111111] tabular-nums">
                      {bike.priceDisplay}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#C62828] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 bg-[#FAFAFA] border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-[#52525B] font-mono">
          <span>Press ESC to close</span>
          <span>KMB Kovai Motobikes · Coimbatore, Tamil Nadu</span>
        </div>

      </div>
    </div>
  );
}

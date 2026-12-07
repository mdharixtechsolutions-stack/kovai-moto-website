import { useState, useMemo } from 'react';
import { Search, Filter, RotateCcw, ArrowRight, GitCompare, Check, Zap } from 'lucide-react';
import { Bike } from '../data/bikes';

interface BikeCollectionProps {
  bikes: Bike[];
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  onSelectBike: (bike: Bike) => void;
  onEnquireBike: (bike: Bike) => void;
  comparisonList: Bike[];
  onToggleCompare: (bike: Bike) => void;
}

export function BikeCollection({
  bikes,
  selectedBrand,
  onSelectBrand,
  onSelectBike,
  onEnquireBike,
  comparisonList,
  onToggleCompare,
}: BikeCollectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('All');
  const [selectedEngineRange, setSelectedEngineRange] = useState<string>('All');
  const [selectedFuelType, setSelectedFuelType] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'power'>('featured');

  const categories = ['All', 'Scooter', 'Commuter', 'Executive', 'Electric'];
  const priceRanges = [
    { label: 'All Prices', value: 'All' },
    { label: 'Under ₹85,000', value: 'under-85k' },
    { label: '₹85K – ₹1.2 Lakh', value: '85k-120k' },
    { label: 'Above ₹1.2 Lakh', value: 'above-120k' },
  ];
  const engineRanges = [
    { label: 'All Displacements', value: 'All' },
    { label: '100cc – 110cc', value: '100-110' },
    { label: '125cc Segment', value: '125' },
    { label: 'Electric Smart EV', value: 'ev' },
  ];

  // Filtering Logic
  const filteredBikes = useMemo(() => {
    return bikes.filter((bike) => {
      // Brand filter
      if (selectedBrand !== 'All' && bike.brand.toLowerCase() !== selectedBrand.toLowerCase()) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'All' && bike.category !== selectedCategory) {
        return false;
      }
      // Fuel Type filter
      if (selectedFuelType !== 'All' && bike.fuelType !== selectedFuelType) {
        return false;
      }
      // Price Range filter
      if (selectedPriceRange === 'under-85k' && bike.price >= 85000) return false;
      if (selectedPriceRange === '85k-120k' && (bike.price < 85000 || bike.price > 120000)) return false;
      if (selectedPriceRange === 'above-120k' && bike.price <= 120000) return false;

      // Engine CC Range filter
      if (selectedEngineRange === '100-110' && (bike.engineCc < 95 || bike.engineCc > 115)) return false;
      if (selectedEngineRange === '125' && (bike.engineCc < 120 || bike.engineCc > 130)) return false;
      if (selectedEngineRange === 'ev' && bike.fuelType !== 'Electric') return false;

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = bike.name.toLowerCase().includes(query);
        const matchesBrand = bike.brand.toLowerCase().includes(query);
        const matchesCat = bike.category.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesCat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'power') return b.engineCc - a.engineCc;
      return 0; // default order
    });
  }, [bikes, selectedBrand, selectedCategory, selectedPriceRange, selectedEngineRange, selectedFuelType, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onSelectBrand('All');
    setSelectedCategory('All');
    setSelectedPriceRange('All');
    setSelectedEngineRange('All');
    setSelectedFuelType('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedBrand !== 'All' ||
    selectedCategory !== 'All' ||
    selectedPriceRange !== 'All' ||
    selectedEngineRange !== 'All' ||
    selectedFuelType !== 'All' ||
    searchQuery.trim() !== '';

  return (
    <section id="bikes" className="py-24 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <span className="w-4 h-[2px] bg-[#C62828]" />
              <span>Inventory Catalog</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              Motorcycle Collection
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md">
            Filter through premium motorcycles engineered for speed, endurance, and city cruising.
            Compare technical specs or book an on-road consultation.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-5 mb-10 shadow-sm space-y-4">
          
          {/* Top Row: Search + Category Segments + Reset */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]" />
              <input
                type="text"
                placeholder="Search model, brand or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-[#D4D4D8] focus:border-[#C62828] rounded text-sm text-[#111111] placeholder-[#71717A] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#52525B] hover:text-[#111111]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Segmented Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 hide-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#C62828] text-white shadow'
                      : 'bg-white border border-[#E5E5E5] text-[#52525B] hover:text-[#111111] hover:bg-[#F4F4F5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Reset Filters CTA */}
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 text-xs font-medium text-[#C62828] hover:text-[#B71C1C] px-2 py-1 transition-colors self-end lg:self-center cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Secondary Filter Dropdowns & Sorting */}
          <div className="pt-3 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {/* Price Filter */}
            <div>
              <label className="block text-[11px] text-[#52525B] uppercase tracking-wider mb-1">Price Range</label>
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="w-full bg-white border border-[#D4D4D8] rounded px-2.5 py-1.5 text-[#111111] focus:border-[#C62828] focus:outline-none"
              >
                {priceRanges.map((pr) => (
                  <option key={pr.value} value={pr.value} className="bg-white text-[#111111]">
                    {pr.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Engine Displacement Filter */}
            <div>
              <label className="block text-[11px] text-[#52525B] uppercase tracking-wider mb-1">Engine Size</label>
              <select
                value={selectedEngineRange}
                onChange={(e) => setSelectedEngineRange(e.target.value)}
                className="w-full bg-white border border-[#D4D4D8] rounded px-2.5 py-1.5 text-[#111111] focus:border-[#C62828] focus:outline-none"
              >
                {engineRanges.map((er) => (
                  <option key={er.value} value={er.value} className="bg-white text-[#111111]">
                    {er.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-[11px] text-[#52525B] uppercase tracking-wider mb-1">Fuel Type</label>
              <select
                value={selectedFuelType}
                onChange={(e) => setSelectedFuelType(e.target.value)}
                className="w-full bg-white border border-[#D4D4D8] rounded px-2.5 py-1.5 text-[#111111] focus:border-[#C62828] focus:outline-none"
              >
                <option value="All">All Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-[11px] text-[#52525B] uppercase tracking-wider mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-white border border-[#D4D4D8] rounded px-2.5 py-1.5 text-[#111111] focus:border-[#C62828] focus:outline-none"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="power">Displacement: Highest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Metadata Bar */}
        <div className="flex items-center justify-between text-xs text-[#52525B] mb-6">
          <div className="flex items-center gap-2">
            <span>Showing <strong className="text-[#111111] tabular-nums">{filteredBikes.length}</strong> available motorcycles</span>
            {selectedBrand !== 'All' && (
              <>
                <span>·</span>
                <span className="text-[#C62828] font-semibold">{selectedBrand} only</span>
              </>
            )}
          </div>
          {comparisonList.length > 0 && (
            <span className="text-xs text-[#3F3F46]">
              {comparisonList.length}/3 bikes selected for comparison
            </span>
          )}
        </div>

        {/* Bike Cards Grid */}
        {filteredBikes.length === 0 ? (
          <div className="text-center py-20 bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg">
            <Filter className="w-10 h-10 text-[#A1A1AA] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#111111] font-heading">No motorcycles found matching criteria</h3>
            <p className="text-xs text-[#52525B] mt-1 max-w-sm mx-auto">
              Try adjusting your filter sliders or search query to explore other models in our showroom inventory.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-5 px-4 py-2 bg-white hover:bg-[#F4F4F5] text-xs font-semibold text-[#111111] border border-[#D4D4D8] rounded transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredBikes.map((bike) => {
              const isCompared = comparisonList.some((c) => c.id === bike.id);

              return (
                <div
                  key={bike.id}
                  className="group relative bg-white hover:bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#D4D4D8] rounded-lg overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1"
                >
                  {/* Card Visual Header with Image */}
                  <div className="relative aspect-[16/10] bg-[#F8FAFC] overflow-hidden">
                    <img
                      src={bike.image}
                      alt={`${bike.brand} ${bike.name}`}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Subtle bottom scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />

                    {/* Compare Quick Toggle (Top Right) */}
                    <button
                      onClick={() => onToggleCompare(bike)}
                      className={`absolute top-3 right-3 px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1.5 transition-all backdrop-blur-md cursor-pointer ${
                        isCompared
                          ? 'bg-[#C62828] text-white shadow-md'
                          : 'bg-white/90 hover:bg-white text-[#3F3F46] hover:text-[#111111] border border-[#E5E5E5]'
                      }`}
                      title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                    >
                      {isCompared ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Comparing</span>
                        </>
                      ) : (
                        <>
                          <GitCompare className="w-3 h-3" />
                          <span>Compare</span>
                        </>
                      )}
                    </button>

                    {/* Fuel Type & Category Label (Top Left) */}
                    <div className="absolute top-3 left-3 text-[11px] font-mono text-[#111111] bg-white/90 border border-[#E5E5E5] px-2 py-0.5 rounded backdrop-blur-sm">
                      {bike.category} · {bike.fuelType}
                    </div>

                    {/* Brand indicator on bottom image strip */}
                    <div className="absolute bottom-2 left-4 text-xs font-bold uppercase tracking-wider text-white">
                      {bike.brand}
                    </div>
                  </div>

                  {/* Card Body Information */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Bike Name */}
                      <h3 className="text-xl font-bold text-[#111111] font-heading transition-colors">
                        {bike.name}
                      </h3>
                      
                      {/* Tagline */}
                      <p className="text-xs text-[#52525B] mt-1 line-clamp-1 italic">
                        {bike.tagline}
                      </p>

                      {/* Technical Specs 3-Column Strip (Unboxed Clean Text) */}
                      <div className="mt-4 pt-3 pb-3 border-y border-[#E5E5E5] grid grid-cols-3 gap-2 text-left">
                        <div>
                          <span className="block text-[10px] text-[#52525B] uppercase tracking-wider">Engine</span>
                          <span className="font-semibold text-xs text-[#111111] tabular-nums font-heading">
                            {bike.engineCc} cc
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#52525B] uppercase tracking-wider">Mileage</span>
                          <span className="font-semibold text-xs text-[#111111] tabular-nums font-heading">
                            {bike.mileage}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] text-[#52525B] uppercase tracking-wider">Top Speed</span>
                          <span className="font-semibold text-xs text-[#111111] tabular-nums font-heading">
                            {bike.topSpeed.split(' ')[0]} km/h
                          </span>
                        </div>
                      </div>

                      {/* Starting Price */}
                      <div className="mt-4 flex items-baseline justify-between">
                        <div>
                          <span className="block text-[10px] text-[#52525B] uppercase tracking-wider">Starting Price</span>
                          <span className="text-xl font-extrabold text-[#111111] font-heading tabular-nums">
                            {bike.priceDisplay}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#52525B]">Ex-Showroom</span>
                      </div>
                    </div>

                    {/* Action Buttons: View Details & Enquire Now */}
                    <div className="mt-5 pt-3 border-t border-[#E5E5E5] grid grid-cols-2 gap-2.5">
                      <button
                        onClick={() => onSelectBike(bike)}
                        className="py-2.5 px-3 text-xs font-semibold uppercase tracking-wider text-[#111111] bg-[#F4F4F5] hover:bg-[#E4E4E7] border border-[#D4D4D8] rounded transition-colors text-center cursor-pointer"
                      >
                        View Details
                      </button>

                      <button
                        onClick={() => onEnquireBike(bike)}
                        className="py-2.5 px-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#C62828] hover:bg-[#B71C1C] rounded transition-colors text-center cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}

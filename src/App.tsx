/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BIKES, BRANDS, Bike, DealershipOffer } from './data/bikes';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandsSection } from './components/BrandsSection';
import { FeaturedShowcase } from './components/FeaturedShowcase';
import { BikeCollection } from './components/BikeCollection';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { WhyChooseKBM } from './components/WhyChooseKBM';
import { OffersSection } from './components/OffersSection';
import { TestRideSection } from './components/TestRideSection';
import { ReviewsSection } from './components/ReviewsSection';
import { CinematicGallery } from './components/CinematicGallery';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { BikeDetailModal } from './components/BikeDetailModal';
import { CompareModal } from './components/CompareModal';
import { EnquiryModal } from './components/EnquiryModal';
import { QuickSearchModal } from './components/QuickSearchModal';
import { BrochuresSection } from './components/BrochuresSection';
import { ProductBrochure } from './data/brochures';
import { GitCompare, X, ArrowRight } from 'lucide-react';

export default function App() {
  // Global filter & selection states
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  
  // Modals & Panels
  const [detailBike, setDetailBike] = useState<Bike | null>(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryBike, setEnquiryBike] = useState<Bike | null>(null);
  const [enquiryOffer, setEnquiryOffer] = useState<DealershipOffer | null>(null);
  const [enquiryBrochure, setEnquiryBrochure] = useState<ProductBrochure | null>(null);
  
  // Test ride preselection
  const [testRideBike, setTestRideBike] = useState<Bike | null>(null);

  // Comparison List (up to 3 bikes)
  const [comparisonList, setComparisonList] = useState<Bike[]>([]);

  // Smooth Navigation Handler
  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Compare toggling
  const handleToggleCompare = (bike: Bike) => {
    setComparisonList((prev) => {
      const exists = prev.some((b) => b.id === bike.id);
      if (exists) {
        return prev.filter((b) => b.id !== bike.id);
      }
      if (prev.length >= 3) {
        // limit to 3 bikes
        return [...prev.slice(1), bike];
      }
      return [...prev, bike];
    });
  };

  const handleRemoveFromCompare = (bikeId: string) => {
    setComparisonList((prev) => prev.filter((b) => b.id !== bikeId));
  };

  const handleAddToCompare = (bike: Bike) => {
    if (comparisonList.length < 3 && !comparisonList.some((b) => b.id === bike.id)) {
      setComparisonList((prev) => [...prev, bike]);
    }
  };

  // Enquire handlers
  const handleOpenEnquiry = (bike?: Bike, brochure?: ProductBrochure) => {
    setEnquiryBike(bike || null);
    setEnquiryBrochure(brochure || null);
    setEnquiryOffer(null);
    setIsEnquiryModalOpen(true);
  };

  const handleClaimOffer = (offer: DealershipOffer) => {
    setEnquiryOffer(offer);
    setEnquiryBike(null);
    setEnquiryBrochure(null);
    setIsEnquiryModalOpen(true);
  };

  // Test ride action
  const handleBookTestRide = (bike: Bike) => {
    setTestRideBike(bike);
    handleNavigateSection('test-ride');
  };

  // Filtered views
  const featuredBikes = BIKES.filter((b) => b.isFeatured);
  const newArrivals = BIKES.filter((b) => b.isNewArrival);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans antialiased selection:bg-[#C62828] selection:text-white">
      {/* 1. Header & Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenEnquiry={handleOpenEnquiry}
        comparisonList={comparisonList}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      <main>
        {/* 2. Hero Section */}
        <HeroSection
          onExploreBikes={() => handleNavigateSection('bikes')}
          onViewBrands={() => handleNavigateSection('brands')}
          onBookTestRide={() => handleNavigateSection('test-ride')}
        />

        {/* 3. Multi-Brand Section */}
        <BrandsSection
          selectedBrand={selectedBrand}
          onSelectBrand={(brand) => {
            setSelectedBrand(brand);
            handleNavigateSection('bikes');
          }}
        />

        {/* 4. Featured Bikes Showcase */}
        <FeaturedShowcase
          featuredBikes={featuredBikes}
          onSelectBike={(bike) => setDetailBike(bike)}
          onBookTestRide={handleBookTestRide}
        />

        {/* 5. Bike Collection Catalog with Filters */}
        <BikeCollection
          bikes={BIKES}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          onSelectBike={(bike) => setDetailBike(bike)}
          onEnquireBike={(bike) => handleOpenEnquiry(bike)}
          comparisonList={comparisonList}
          onToggleCompare={handleToggleCompare}
        />

        {/* 6. Product E-Brochures & WhatsApp Punching Hub */}
        <BrochuresSection onOpenEnquiry={(brochure) => handleOpenEnquiry(undefined, brochure)} />

        {/* 7. New Arrivals Section */}
        <NewArrivalsSection
          newArrivals={newArrivals}
          onSelectBike={(bike) => setDetailBike(bike)}
          onEnquireBike={(bike) => handleOpenEnquiry(bike)}
        />

        {/* 7. Offers Section ("Ride More. Pay Less.") */}
        <OffersSection onClaimOffer={handleClaimOffer} />

        {/* 8. Why Choose KBM (Four Feature Cards) */}
        <WhyChooseKBM />

        {/* 9. Test Ride Section */}
        <TestRideSection preselectedBike={testRideBike} />

        {/* 10. Customer Reviews Testimonials */}
        <ReviewsSection />

        {/* 11. Cinematic Dark Gallery */}
        <CinematicGallery />

        {/* 12. Location & Showroom Information */}
        <LocationSection onOpenEnquiry={() => handleOpenEnquiry()} />
      </main>

      {/* 13. Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onSelectBrand={(brand) => setSelectedBrand(brand)}
      />

      {/* Persistent Floating Comparison Bar (when bikes are selected) */}
      {comparisonList.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-white/95 border border-[#E5E5E5] shadow-xl rounded-full px-5 py-2.5 backdrop-blur-md flex items-center gap-4 animate-in slide-in-from-bottom-3">
          <div className="flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-[#C62828]" />
            <span className="text-xs font-semibold text-[#111111]">
              {comparisonList.length} of 3 Selected
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {comparisonList.map((bike) => (
              <span
                key={bike.id}
                className="text-[11px] bg-[#F4F4F5] border border-[#E5E5E5] px-2.5 py-1 rounded-full text-[#333333] flex items-center gap-1.5"
              >
                <span className="truncate max-w-[90px]">{bike.name}</span>
                <button
                  onClick={() => handleRemoveFromCompare(bike.id)}
                  className="hover:text-[#C62828]"
                  title="Remove"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="px-4 py-1.5 bg-[#C62828] hover:bg-[#B71C1C] text-white text-xs font-semibold uppercase tracking-wider rounded-full transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Modal: Bike Full Details */}
      <BikeDetailModal
        bike={detailBike}
        onClose={() => setDetailBike(null)}
        onBookTestRide={handleBookTestRide}
        onEnquireNow={(bike) => handleOpenEnquiry(bike)}
      />

      {/* Modal: Compare Bikes Side-By-Side */}
      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparisonList={comparisonList}
        allBikes={BIKES}
        onRemoveBike={handleRemoveFromCompare}
        onAddBike={handleAddToCompare}
        onSelectBike={(bike) => setDetailBike(bike)}
        onClearAll={() => setComparisonList([])}
      />

      {/* Modal: Quick Search (Ctrl+K) */}
      <QuickSearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectBike={(bike) => setDetailBike(bike)}
      />

      {/* Modal: Enquiry & Price Quote */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => {
          setIsEnquiryModalOpen(false);
          setEnquiryBrochure(null);
        }}
        selectedBike={enquiryBike}
        selectedOffer={enquiryOffer}
        selectedBrochure={enquiryBrochure}
      />
    </div>
  );
}

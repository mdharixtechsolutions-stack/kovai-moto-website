import { useState, useMemo } from 'react';
import { X, ArrowRight, Check, Calculator, ShieldCheck, Zap, Compass, RotateCw } from 'lucide-react';
import { Bike } from '../data/bikes';

interface BikeDetailModalProps {
  bike: Bike | null;
  onClose: () => void;
  onBookTestRide: (bike: Bike) => void;
  onEnquireNow: (bike: Bike) => void;
}

export function BikeDetailModal({ bike, onClose, onBookTestRide, onEnquireNow }: BikeDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'emi'>('specs');
  
  // 360 Degree angle simulation scrubber
  const [turntableAngle, setTurntableAngle] = useState(0);

  // EMI Calculator states
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20); // 20% down payment
  const [loanTenureMonths, setLoanTenureMonths] = useState<number>(36); // 36 months
  const [interestRatePercent, setInterestRatePercent] = useState<number>(8.5); // 8.5%

  if (!bike) return null;

  const currentGallery = bike.gallery && bike.gallery.length > 0 ? bike.gallery : [bike.image];

  // Real-time EMI computation
  const { principal, monthlyEmi, totalInterest, totalAmountPayable, downPaymentAmount } = useMemo(() => {
    const onRoad = bike.onRoadPriceEst;
    const downPayment = Math.round((onRoad * downPaymentPercent) / 100);
    const loanAmount = Math.max(0, onRoad - downPayment);
    const monthlyRate = (interestRatePercent / 12) / 100;
    
    // Formula: E = P * r * (1+r)^n / ((1+r)^n - 1)
    let emi = 0;
    if (loanAmount > 0 && loanTenureMonths > 0) {
      if (monthlyRate === 0) {
        emi = loanAmount / loanTenureMonths;
      } else {
        const factor = Math.pow(1 + monthlyRate, loanTenureMonths);
        emi = (loanAmount * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayable = emi * loanTenureMonths;
    const interest = Math.max(0, totalPayable - loanAmount);

    return {
      principal: loanAmount,
      monthlyEmi: Math.round(emi),
      totalInterest: Math.round(interest),
      totalAmountPayable: Math.round(totalPayable),
      downPaymentAmount: downPayment,
    };
  }, [bike.onRoadPriceEst, downPaymentPercent, loanTenureMonths, interestRatePercent]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-5xl bg-white border border-[#E5E5E5] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[94vh]">
        
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E5E5E5] flex items-center justify-between bg-[#FAFAFA]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#9A743B] font-semibold">
              <span>{bike.brand}</span>
              <span>·</span>
              <span className="text-[#52525B]">{bike.category} Series</span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#111111] font-heading mt-0.5">
              {bike.name}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-[#E4E4E7] hover:bg-[#D4D4D8] text-[#3F3F46] hover:text-[#111111] transition-colors cursor-pointer"
            aria-label="Close bike details modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Container */}
        <div className="p-4 sm:p-6 sm:p-8 overflow-y-auto flex-1 space-y-8">
          
          {/* Top Section: Visual Gallery + Quick Spec Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Gallery & 360 Visuals (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              {/* Main Display Image */}
              <div className="relative aspect-[16/10] bg-[#F8FAFC] rounded-lg border border-[#E5E5E5] overflow-hidden flex items-center justify-center p-2 group shadow-inner">
                <img
                  src={currentGallery[activeImageIndex] || bike.image}
                  alt={`${bike.name} angle`}
                  className="w-full h-full object-cover rounded transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Simulated 360 Rotation Angle Indicator */}
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm border border-[#E5E5E5] px-2.5 py-1 rounded text-[11px] font-mono text-[#111111] flex items-center gap-1.5 shadow-xs">
                  <RotateCw className="w-3 h-3 text-[#C62828]" />
                  <span>{turntableAngle}° Studio Perspective</span>
                </div>
              </div>

              {/* Angle Switcher & 360 Scrub Control */}
              <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#52525B]">
                  <span className="flex items-center gap-1.5 font-medium text-[#111111]">
                    <RotateCw className="w-3.5 h-3.5 text-[#C62828]" />
                    Interactive Studio Turntable
                  </span>
                  <span className="font-mono text-[11px]">{turntableAngle}° / 360°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  step="45"
                  value={turntableAngle}
                  onChange={(e) => {
                    const angle = Number(e.target.value);
                    setTurntableAngle(angle);
                    // Cycle gallery image index based on angle
                    if (currentGallery.length > 1) {
                      const idx = Math.floor((angle / 360) * currentGallery.length) % currentGallery.length;
                      setActiveImageIndex(idx);
                    }
                  }}
                  className="w-full accent-[#C62828] cursor-pointer"
                />
              </div>

              {/* Thumbnails list */}
              {currentGallery.length > 1 && (
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1 hide-scrollbar">
                  {currentGallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveImageIndex(idx);
                        setTurntableAngle(idx * 90);
                      }}
                      className={`relative w-20 h-14 rounded overflow-hidden border transition-all shrink-0 cursor-pointer ${
                        activeImageIndex === idx ? 'border-[#C62828] ring-1 ring-[#C62828]' : 'border-[#E5E5E5] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Pricing & Key Attributes (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Pricing Box */}
              <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#52525B] block">Ex-Showroom Price</span>
                    <span className="text-3xl font-extrabold text-[#111111] font-heading tabular-nums">
                      {bike.priceDisplay}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] uppercase tracking-wider text-[#52525B] block">Est. On-Road</span>
                    <span className="text-base font-bold text-[#3F3F46] tabular-nums">
                      ₹ {(bike.onRoadPriceEst / 100000).toFixed(2)} Lakh
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E5E5] flex items-center justify-between text-xs text-[#52525B]">
                  <span>Estimated Monthly EMI from:</span>
                  <strong className="font-heading text-sm tabular-nums text-[#C62828]">
                    ₹ {monthlyEmi.toLocaleString('en-IN')}/mo
                  </strong>
                </div>
              </div>

              {/* Color Swatch Picker */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#52525B] mb-2.5">
                  Available Colorways: <span className="text-[#111111] normal-case font-normal">{bike.colors[selectedColorIndex]?.name}</span>
                </label>
                <div className="flex items-center gap-3">
                  {bike.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColorIndex(idx)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform cursor-pointer relative flex items-center justify-center ${
                        selectedColorIndex === idx ? 'scale-110 border-[#111111] ring-2 ring-[#C62828]' : 'border-[#D4D4D8] hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColorIndex === idx && <Check className="w-3.5 h-3.5 text-white mix-blend-difference" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onBookTestRide(bike);
                  }}
                  className="w-full py-3.5 px-5 bg-[#C62828] hover:bg-[#B71C1C] text-white font-semibold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#C62828]/20"
                >
                  <span>Book VIP Test Ride</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onEnquireNow(bike);
                  }}
                  className="w-full py-3 px-5 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] border border-[#D4D4D8] font-semibold text-xs uppercase tracking-wider rounded transition-colors text-center cursor-pointer"
                >
                  Request Detailed On-Road Quote
                </button>
              </div>

              {/* Dealership Assurance points */}
              <div className="pt-2 text-[11px] text-[#52525B] space-y-1.5 font-mono">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C62828]" />
                  <span>Immediate Showroom Delivery on Pre-Booked Units</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C62828]" />
                  <span>Official OEM Warranty + Roadside Assistance</span>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Tabs: Technical Specifications / Key Features / Real-time EMI Calculator */}
          <div className="pt-4 border-t border-[#E5E5E5]">
            {/* Tab navigation buttons */}
            <div className="flex items-center gap-2 border-b border-[#E5E5E5] pb-2 mb-6">
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer ${
                  activeTab === 'specs'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer ${
                  activeTab === 'features'
                    ? 'bg-[#111111] text-white'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                Key Highlights
              </button>
              <button
                onClick={() => setActiveTab('emi')}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'emi'
                    ? 'bg-[#C62828] text-white'
                    : 'text-[#52525B] hover:text-[#111111]'
                }`}
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>EMI Calculator</span>
              </button>
            </div>

            {/* TAB CONTENT: Specifications */}
            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="space-y-3 bg-[#FAFAFA] p-4 rounded border border-[#E5E5E5]">
                  <h4 className="font-heading font-bold text-[#111111] text-sm mb-3">Powertrain & Performance</h4>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Engine Displacement</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.engineCc} cc</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Maximum Power</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.power}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Peak Torque</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.torque}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Claimed Mileage</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.mileage}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#52525B]">Transmission</span>
                    <span className="text-[#111111] font-semibold text-right max-w-[200px]">{bike.transmission}</span>
                  </div>
                </div>

                <div className="space-y-3 bg-[#FAFAFA] p-4 rounded border border-[#E5E5E5]">
                  <h4 className="font-heading font-bold text-[#111111] text-sm mb-3">Chassis, Wheels & Dimensions</h4>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Kerb Weight</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.kerbWeight}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Fuel Tank Capacity</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.fuelCapacity}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Seat Height</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.seatHeight}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5E5]">
                    <span className="text-[#52525B]">Braking & Safety</span>
                    <span className="text-[#111111] font-semibold text-right max-w-[200px]">{bike.brakes}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[#52525B]">Top Speed Benchmark</span>
                    <span className="text-[#111111] font-semibold tabular-nums">{bike.topSpeed}</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Features */}
            {activeTab === 'features' && (
              <div className="space-y-4">
                <p className="text-xs text-[#3F3F46] leading-relaxed">
                  {bike.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {bike.highlights.map((feat, idx) => (
                    <div key={idx} className="p-3 bg-[#FAFAFA] border border-[#E5E5E5] rounded flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#C62828]/15 text-[#C62828] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs text-[#111111] font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB CONTENT: Real-Time EMI Calculator */}
            {activeTab === 'emi' && (
              <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-5 sm:p-6 space-y-6">
                <div>
                  <h4 className="font-heading font-bold text-base text-[#111111]">
                    Personalized Motorcycle Loan & EMI Estimator
                  </h4>
                  <p className="text-xs text-[#52525B] mt-1">
                    Calculate monthly installments based on on-road estimate: ₹ {(bike.onRoadPriceEst / 100000).toFixed(2)} Lakh
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Slider 1: Down Payment */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#52525B]">Down Payment ({downPaymentPercent}%)</span>
                      <strong className="text-[#111111] font-mono tabular-nums">
                        ₹ {downPaymentAmount.toLocaleString('en-IN')}
                      </strong>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="60"
                      step="5"
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="w-full accent-[#C62828] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#71717A]">
                      <span>10% (Min)</span>
                      <span>60%</span>
                    </div>
                  </div>

                  {/* Slider 2: Loan Tenure */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#52525B]">Tenure</span>
                      <strong className="text-[#111111] font-mono tabular-nums">{loanTenureMonths} Months ({loanTenureMonths / 12} Yrs)</strong>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {[12, 24, 36, 48].map((months) => (
                        <button
                          key={months}
                          onClick={() => setLoanTenureMonths(months)}
                          className={`py-1.5 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                            loanTenureMonths === months
                              ? 'bg-[#C62828] text-white border-[#C62828]'
                              : 'bg-white text-[#52525B] border-[#D4D4D8] hover:text-[#111111]'
                          }`}
                        >
                          {months}M
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slider 3: Interest Rate */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#52525B]">Interest Rate</span>
                      <strong className="text-[#111111] font-mono tabular-nums">{interestRatePercent.toFixed(1)}% p.a.</strong>
                    </div>
                    <input
                      type="range"
                      min="6.99"
                      max="13.0"
                      step="0.1"
                      value={interestRatePercent}
                      onChange={(e) => setInterestRatePercent(Number(e.target.value))}
                      className="w-full accent-[#C62828] cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] text-[#71717A]">
                      <span>6.99% (Special KMB Kovai Rate)</span>
                      <span>13.0%</span>
                    </div>
                  </div>
                </div>

                {/* Calculation Summary Bar */}
                <div className="p-4 bg-white border border-[#E5E5E5] rounded-lg grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
                  <div>
                    <span className="text-[10px] text-[#52525B] uppercase tracking-wider block">Monthly EMI</span>
                    <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#C62828] tabular-nums">
                      ₹ {monthlyEmi.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#52525B] uppercase tracking-wider block">Principal Loan</span>
                    <span className="font-heading font-bold text-base text-[#111111] tabular-nums">
                      ₹ {principal.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#52525B] uppercase tracking-wider block">Total Interest</span>
                    <span className="font-heading font-bold text-base text-[#111111] tabular-nums">
                      ₹ {totalInterest.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#52525B] uppercase tracking-wider block">Total Payable</span>
                    <span className="font-heading font-bold text-base text-[#111111] tabular-nums">
                      ₹ {totalAmountPayable.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-[#52525B]">
                  <span>Pre-approved banking partners: HDFC Bank, ICICI Bank, IDFC First, Axis Bank, Tata Capital.</span>
                  <button
                    onClick={() => {
                      onClose();
                      onEnquireNow(bike);
                    }}
                    className="text-[#C62828] hover:underline font-semibold cursor-pointer"
                  >
                    Apply for instant loan approval →
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

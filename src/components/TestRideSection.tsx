import { useState, useEffect } from 'react';
import { Calendar, MapPin, CheckCircle, ArrowRight, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { BIKES, BRANDS, Bike } from '../data/bikes';

interface TestRideSectionProps {
  preselectedBike?: Bike | null;
}

export function TestRideSection({ preselectedBike }: TestRideSectionProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [selectedBrand, setSelectedBrand] = useState(preselectedBike?.brand || 'All');
  const [selectedBikeId, setSelectedBikeId] = useState(preselectedBike?.id || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('Morning (10:00 AM - 1:00 PM)');
  const [locationType, setLocationType] = useState<'Showroom' | 'Doorstep'>('Showroom');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  // Update selection if prop changes
  useEffect(() => {
    if (preselectedBike) {
      setSelectedBrand(preselectedBike.brand);
      setSelectedBikeId(preselectedBike.id);
    }
  }, [preselectedBike]);

  // Available bikes based on selected brand
  const availableBikes = selectedBrand === 'All'
    ? BIKES
    : BIKES.filter((b) => b.brand.toLowerCase() === selectedBrand.toLowerCase());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;

    const ref = `KMB-TR-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName('');
    setMobile('');
    setEmail('');
    setPreferredDate('');
  };

  const chosenBike = BIKES.find((b) => b.id === selectedBikeId) || availableBikes[0];

  return (
    <section id="test-ride" className="py-24 bg-[#FAFAFA] border-b border-[#E5E5E5] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#C62828]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline, Narrative & Perks (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C62828] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Experiential Test Drive</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111111] font-heading tracking-tight leading-tight">
              Feel the Ride Before You Buy.
            </h2>

            <p className="text-sm text-[#52525B] leading-relaxed">
              Nothing compares to firing up the ignition and feeling raw power through the throttle.
              Choose any machine from our inventory for a dedicated 45-minute guided track or highway route.
            </p>

            {/* Test Ride Checklist */}
            <div className="pt-4 space-y-3.5 text-xs text-[#3F3F46]">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#C62828] shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-[#111111] block font-medium">Sanitized & Track-Tuned Fleet</strong>
                  <span className="text-[#52525B]">Every motorcycle undergoes a thorough 15-point safety check before your ride.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#C62828] shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-[#111111] block font-medium">Full Gear Provided If Needed</strong>
                  <span className="text-[#52525B]">Sterilized ECE helmet, riding gloves, and armored jacket ready at the showroom.</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#C62828] shrink-0 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <div>
                  <strong className="text-[#111111] block font-medium">Doorstep Test Rides Available</strong>
                  <span className="text-[#52525B]">We bring your chosen motorcycle to your home or office within city limits.</span>
                </div>
              </div>
            </div>

            {/* Call support */}
            <div className="pt-4 border-t border-[#E5E5E5] flex items-center gap-3 text-xs text-[#52525B]">
              <span>Prefer booking by phone?</span>
              <a href="tel:+917871099911" className="text-[#111111] hover:text-[#C62828] font-semibold flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#C62828]" /> +91 78710 99911
              </a>
            </div>
          </div>

          {/* Right Column: High-Conversion Booking Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E5E5E5] rounded-xl p-6 sm:p-8 shadow-md relative">
              
              {isSubmitted ? (
                /* Submission Confirmation State */
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#111111] font-heading">
                    Test Ride Reserved!
                  </h3>

                  <p className="text-xs text-[#52525B] max-w-md mx-auto">
                    Thank you <strong className="text-[#111111]">{name}</strong>. Your test ride slot for the{' '}
                    <strong className="text-[#111111]">{chosenBike?.brand} {chosenBike?.name}</strong> has been allocated.
                  </p>

                  <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-lg p-4 max-w-sm mx-auto text-left space-y-2 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-[#52525B]">Booking Ref:</span>
                      <span className="text-[#111111] font-bold">{bookingRef}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#52525B]">Motorcycle:</span>
                      <span className="text-[#111111]">{chosenBike?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#52525B]">Location:</span>
                      <span className="text-[#111111]">{locationType} Ride</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#52525B]">Contact:</span>
                      <span className="text-[#111111]">{mobile}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#52525B]">
                    A ride coordinator will reach out on WhatsApp within 30 minutes to verify your valid Driving License.
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-4 px-6 py-2.5 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111111] border border-[#D4D4D8] text-xs font-semibold rounded uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Book Another Test Ride
                  </button>
                </div>
              ) : (
                /* Booking Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[#E5E5E5] pb-4 mb-4">
                    <h3 className="text-lg font-bold text-[#111111] font-heading">
                      Select Motorcycle & Preferred Slot
                    </h3>
                    <p className="text-xs text-[#52525B] mt-0.5">
                      Complimentary ride slot with dedicated ride consultant. Valid DL required.
                    </p>
                  </div>

                  {/* Brand & Bike Selector Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        1. Select Brand
                      </label>
                      <select
                        value={selectedBrand}
                        onChange={(e) => {
                          setSelectedBrand(e.target.value);
                          const newBikes = e.target.value === 'All' ? BIKES : BIKES.filter(b => b.brand.toLowerCase() === e.target.value.toLowerCase());
                          if (newBikes.length > 0) setSelectedBikeId(newBikes[0].id);
                        }}
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#C62828]"
                      >
                        <option value="All">All Brands</option>
                        {BRANDS.map((br) => (
                          <option key={br.id} value={br.name}>
                            {br.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        2. Select Motorcycle
                      </label>
                      <select
                        value={selectedBikeId}
                        onChange={(e) => setSelectedBikeId(e.target.value)}
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#C62828]"
                        required
                      >
                        {availableBikes.map((bike) => (
                          <option key={bike.id} value={bike.id}>
                            {bike.brand} - {bike.name} ({bike.priceDisplay})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Rider Contact Info: Name & Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 XXXXX"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
                      />
                    </div>
                  </div>

                  {/* Email & Preferred Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] placeholder-[#71717A] focus:outline-none focus:border-[#C62828]"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        required
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#C62828]"
                      />
                    </div>
                  </div>

                  {/* Location & Slot Selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        Location Preference
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setLocationType('Showroom')}
                          className={`py-2 px-2 text-xs font-semibold rounded border transition-colors cursor-pointer text-center ${
                            locationType === 'Showroom'
                              ? 'bg-[#C62828] text-white border-[#C62828]'
                              : 'bg-[#FAFAFA] text-[#52525B] border-[#D4D4D8]'
                          }`}
                        >
                          KMB Showroom
                        </button>
                        <button
                          type="button"
                          onClick={() => setLocationType('Doorstep')}
                          className={`py-2 px-2 text-xs font-semibold rounded border transition-colors cursor-pointer text-center ${
                            locationType === 'Doorstep'
                              ? 'bg-[#C62828] text-white border-[#C62828]'
                              : 'bg-[#FAFAFA] text-[#52525B] border-[#D4D4D8]'
                          }`}
                        >
                          Doorstep Ride
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-[#52525B] mb-1 font-semibold">
                        Preferred Time Window
                      </label>
                      <select
                        value={preferredSlot}
                        onChange={(e) => setPreferredSlot(e.target.value)}
                        className="w-full bg-[#FAFAFA] border border-[#D4D4D8] rounded p-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#C62828]"
                      >
                        <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                        <option value="Afternoon (1:00 PM - 4:30 PM)">Afternoon (1:00 PM - 4:30 PM)</option>
                        <option value="Evening (4:30 PM - 8:00 PM)">Evening (4:30 PM - 8:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 bg-[#C62828] hover:bg-[#B71C1C] text-white font-semibold text-xs uppercase tracking-wider rounded transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#C62828]/25"
                    >
                      <span>Book a Test Ride</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-[11px] text-[#52525B] text-center pt-1 font-mono">
                    Zero cancellation fees · Instant booking confirmation
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

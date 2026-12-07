import { Layers, ShieldCheck, BadgePercent, Headphones, CheckCircle2, Clock, Wrench, Sparkles } from 'lucide-react';

export function WhyChooseKBM() {
  const features = [
    {
      number: '01',
      title: 'Multi-Brand Choice',
      description: 'Explore Honda, TVS, Hero, Suzuki & Yamaha side-by-side under one showroom.',
      details: 'Take comparative family test rides of Activa, Jupiter, Access, Splendor, and SP 125 with unbiased expert guidance to find the ideal mileage and comfort.',
      icon: <Layers className="w-6 h-6 text-[#C62828]" />,
    },
    {
      number: '02',
      title: 'Same-Day TN Delivery',
      description: 'Instant spot registration for TN-37, TN-38, TN-66 & TN-99 RTO zones.',
      details: 'Direct factory-allocated vehicles with full Pre-Delivery Inspection (PDI), road tax, high-security number plates, and on-spot insurance delivery within hours.',
      icon: <Clock className="w-6 h-6 text-[#C62828]" />,
    },
    {
      number: '03',
      title: 'Low Down Payment ₹1,999*',
      description: 'Instant loan approvals with TVS Credit, HDFC, Chola & Shriram Finance.',
      details: 'Minimal documentation, 100% on-road funding schemes, low interest rates, and flexible monthly EMIs designed for salaried and self-employed families.',
      icon: <BadgePercent className="w-6 h-6 text-[#C62828]" />,
    },
    {
      number: '04',
      title: 'Free Family Care Kit',
      description: 'Complimentary safety bundle, 5 free services, and Tamil Nadu roadside assist.',
      details: 'Every delivery includes an ISI-certified helmet, steel safety guard, floor mat, grip covers, and 5-year engine shield warranty across Coimbatore.',
      icon: <Sparkles className="w-6 h-6 text-[#C62828]" />,
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#F4F4F5] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#52525B] font-semibold mb-2">
              <span className="w-4 h-[2px] bg-[#C62828]" />
              <span>Coimbatore&apos;s Trusted Dealership</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] font-heading tracking-tight">
              Why Choose KMB Kovai Motobikes
            </h2>
          </div>
          <p className="text-sm text-[#52525B] max-w-md">
            Over 50,000 satisfied families across Coimbatore and Western Tamil Nadu trust KMB for transparent on-road pricing, top exchange value, and lifetime service support.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat) => (
            <div
              key={feat.number}
              className="bg-white hover:bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#D4D4D8] rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 group shadow-sm hover:shadow-md"
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5] mb-6">
                  <span className="font-heading font-black text-3xl text-[#D4D4D8] group-hover:text-[#111111] transition-colors tabular-nums">
                    {feat.number}
                  </span>
                  <div className="w-10 h-10 rounded bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center">
                    {feat.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-[#111111] font-heading mb-2">
                  {feat.title}
                </h3>

                {/* Short Brief */}
                <p className="text-xs text-[#3F3F46] font-medium leading-relaxed mb-3">
                  {feat.description}
                </p>

                {/* Detailed Narrative */}
                <p className="text-xs text-[#52525B] leading-relaxed">
                  {feat.details}
                </p>
              </div>

              {/* Verified checkmark */}
              <div className="mt-8 pt-4 border-t border-[#E5E5E5] flex items-center gap-2 text-[11px] text-[#52525B]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C62828]" />
                <span>Verified KMB Coimbatore Standard</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

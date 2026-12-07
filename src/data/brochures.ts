export interface ProductBrochure {
  id: string;
  modelName: string;
  brand: 'Honda' | 'Hero' | 'Yamaha' | 'Suzuki' | 'TVS';
  brandId: 'honda' | 'hero' | 'yamaha' | 'suzuki' | 'tvs';
  category: 'Scooter' | 'Commuter' | 'Sport / Executive';
  engineCc: string;
  mileage: string;
  tagline: string;
  brochureFile: string;
  fileSize: string;
  highlights: string[];
}

export const PRODUCT_BROCHURES: ProductBrochure[] = [
  // 1. Honda
  {
    id: 'honda-dio',
    modelName: 'Honda Dio 110 / 125',
    brand: 'Honda',
    brandId: 'honda',
    category: 'Scooter',
    engineCc: '109.5cc / 123.9cc',
    mileage: '50 - 55 kmpl',
    tagline: 'Moto-Scooter with Youth Styling & Smart Key',
    brochureFile: '/brochures/honda-dio-brochure.pdf',
    fileSize: '6.7 MB',
    highlights: ['Signature LED Headlamp & Split Grab Rail', 'Honda Smart Key with Remote Find & Start', 'Idling Stop System & Combi-Brake System (CBS)'],
  },
  {
    id: 'honda-activa',
    modelName: 'Honda Activa 6G / 125',
    brand: 'Honda',
    brandId: 'honda',
    category: 'Scooter',
    engineCc: '109.5cc PGM-FI',
    mileage: '55 - 60 kmpl',
    tagline: "India's #1 Selling Family Scooter with eSP Technology",
    brochureFile: '/brochures/honda-activa-brochure.pdf',
    fileSize: '4.6 MB',
    highlights: ['Silent ACG Starter Motor', 'External Double-Lid Fuel Filling', 'Robust Full-Metal Body with Telescopic Suspension'],
  },
  {
    id: 'honda-shine',
    modelName: 'Honda Shine 100 / 125',
    brand: 'Honda',
    brandId: 'honda',
    category: 'Commuter',
    engineCc: '98.9cc / 123.9cc',
    mileage: '65 - 70 kmpl',
    tagline: "The King of 125cc Commuters with 5-Speed Smooth Gearbox",
    brochureFile: '/brochures/honda-shine-brochure.pdf',
    fileSize: '22.5 MB',
    highlights: ['Proven eSP Honda Engine with Silent Start', 'Segment-Best 5-Speed Constant Mesh Transmission', 'High Ground Clearance & 651mm Comfortable Long Seat'],
  },

  // 2. Hero
  {
    id: 'hero-xoom',
    modelName: 'Hero Xoom 110 / 125R',
    brand: 'Hero',
    brandId: 'hero',
    category: 'Scooter',
    engineCc: '110.9cc',
    mileage: '50 - 55 kmpl',
    tagline: 'First-in-Segment Cornering Corner-Bending LED Lights',
    brochureFile: '/brochures/hero-xoom-brochure.pdf',
    fileSize: '1.5 MB',
    highlights: ['Industry-First Cornering Lights (Auto Illuminates Turns)', 'Full Digital Speedometer with Bluetooth Connectivity', 'Diamond Cut Aerodynamic Alloy Wheels'],
  },
  {
    id: 'hero-destini',
    modelName: 'Hero Destini 125 XTEC',
    brand: 'Hero',
    brandId: 'hero',
    category: 'Scooter',
    engineCc: '124.6cc',
    mileage: '50 - 54 kmpl',
    tagline: 'Premium Family Scooter with Metal Fender & Backrest',
    brochureFile: '/brochures/hero-destini-brochure.pdf',
    fileSize: '9.7 MB',
    highlights: ['i3S Smart Idle Stop-Start Mileage Saver', 'Pillion Padded Backrest for Ultimate Family Comfort', 'Full LED Projector Headlamp with Chrome Package'],
  },
  {
    id: 'hero-splendor',
    modelName: 'Hero Splendor Plus / XTEC 2.0',
    brand: 'Hero',
    brandId: 'hero',
    category: 'Commuter',
    engineCc: '97.2cc',
    mileage: '68 - 73 kmpl',
    tagline: "India's Mileage Champion with Trusted APDV Engine",
    brochureFile: '/brochures/hero-splendor-brochure.pdf',
    fileSize: '5.5 MB',
    highlights: ['Ultra High Real-World Mileage (70+ kmpl)', 'Full Digital Meter with Real-Time Mileage Readout', 'Bluetooth Call / SMS Alerts & USB Mobile Charging'],
  },

  // 3. Yamaha
  {
    id: 'yamaha-ray-zr',
    modelName: 'Yamaha RayZR 125 Fi Hybrid',
    brand: 'Yamaha',
    brandId: 'yamaha',
    category: 'Scooter',
    engineCc: '125cc Hybrid',
    mileage: '58 - 66 kmpl',
    tagline: 'Lightest in Class at 99 kg with Smart Motor Generator',
    brochureFile: '/brochures/yamaha-ray-zr-brochure.pdf',
    fileSize: '1.6 MB',
    highlights: ['Smart Motor Generator (SMG) Electric Power Assist', 'Featherlight 99 kg Kerb Weight for Effortless City Flicks', '21-Litre Large Underseat Boot & Block Pattern Tyres'],
  },
  {
    id: 'yamaha-fascino',
    modelName: 'Yamaha Fascino 125 Fi Hybrid',
    brand: 'Yamaha',
    brandId: 'yamaha',
    category: 'Scooter',
    engineCc: '125cc Hybrid',
    mileage: '58 - 65 kmpl',
    tagline: 'European Neo-Retro Styling with Smart Electric Assist',
    brochureFile: '/brochures/yamaha-fascino-brochure.pdf',
    fileSize: '2.4 MB',
    highlights: ['Classy Vintage Chrome Mirrors & Curvaceous Body', 'Y-Connect Smartphone App Integration', 'Stop & Start System with Ultra-Smooth Silent Start'],
  },
  {
    id: 'yamaha-fz',
    modelName: 'Yamaha FZ-S Fi Version 4.0 / FZ-X',
    brand: 'Yamaha',
    brandId: 'yamaha',
    category: 'Sport / Executive',
    engineCc: '149cc Fuel Injected',
    mileage: '45 - 50 kmpl',
    tagline: 'Lord of the Streets with Traction Control System',
    brochureFile: '/brochures/yamaha-fz-brochure.pdf',
    fileSize: '3.9 MB',
    highlights: ['Traction Control System (TCS) for High Wet-Grip Safety', '140mm Wide Radial Rear Tyre & Monocross Suspension', 'Single Channel Front ABS with 282mm Disc'],
  },
  {
    id: 'yamaha-r15',
    modelName: 'Yamaha YZF-R15 V4 / R15M',
    brand: 'Yamaha',
    brandId: 'yamaha',
    category: 'Sport / Executive',
    engineCc: '155cc Liquid-Cooled VVA',
    mileage: '42 - 47 kmpl',
    tagline: 'Born of MotoGP DNA with Quick Shifter & Assist Clutch',
    brochureFile: '/brochures/yamaha-r15-brochure.pdf',
    fileSize: '1.3 MB',
    highlights: ['Variable Valve Actuation (VVA) 18.4 PS Powerhouse', 'Upside Down (USD) Front Telescopic Suspension', 'Quick Shifter, Traction Control & Dual Channel ABS'],
  },

  // 4. Suzuki
  {
    id: 'suzuki-access',
    modelName: 'Suzuki Access 125 Ride Connect',
    brand: 'Suzuki',
    brandId: 'suzuki',
    category: 'Scooter',
    engineCc: '124cc SEP Engine',
    mileage: '52 - 58 kmpl',
    tagline: 'Segment Benchmark for Peppy Acceleration & Luxury Ride',
    brochureFile: '/brochures/suzuki-access-125-brochure.pdf',
    fileSize: '811 KB',
    highlights: ['Suzuki Eco Performance (SEP) High Mileage Engine', 'Turn-by-Turn GPS Navigation with Bluetooth Cluster', 'Front External Fuel Lid & Premium Chrome Bezel Headlamp'],
  },
  {
    id: 'suzuki-burgman',
    modelName: 'Suzuki Burgman Street 125',
    brand: 'Suzuki',
    brandId: 'suzuki',
    category: 'Scooter',
    engineCc: '124cc SEP Engine',
    mileage: '50 - 55 kmpl',
    tagline: 'Maxi-Scooter Ergonomics with Upright Cruiser Comfort',
    brochureFile: '/brochures/suzuki-burgman-brochure.pdf',
    fileSize: '3.2 MB',
    highlights: ['Ergonomic Long Floorboard for Cruiser-Style Leg Stretch', 'Windscreen Shield & Dual Glovebox with USB Charger', 'Sporty Upswept Exhaust & Signature LED Tail-Cluster'],
  },
  {
    id: 'suzuki-avenis',
    modelName: 'Suzuki Avenis 125 Ride Connect',
    brand: 'Suzuki',
    brandId: 'suzuki',
    category: 'Scooter',
    engineCc: '124cc SEP Engine',
    mileage: '50 - 55 kmpl',
    tagline: 'Edgy Street Sport Styling with Bluetooth Smart Navigation',
    brochureFile: '/brochures/suzuki-avenis-brochure.pdf',
    fileSize: '62.6 MB',
    highlights: ['Aggressive Aerodynamic Split Tail & Sharp Cowl Design', 'Smartphone Connected Digital Console with WhatsApp/Call Alert', 'Lightweight Body Construction for Quick Cornering'],
  },

  // 5. TVS
  {
    id: 'tvs-jupiter-110',
    modelName: 'TVS All-New Jupiter 110',
    brand: 'TVS',
    brandId: 'tvs',
    category: 'Scooter',
    engineCc: '113.3cc iGO Assist',
    mileage: '55 - 60 kmpl',
    tagline: 'Next-Gen Jupiter with iGO Assist Electric Boost',
    brochureFile: '/brochures/tvs-jupiter-110-brochure.pdf',
    fileSize: '1.6 MB',
    highlights: ['iGO Assist Boost for 10% Extra Acceleration', 'Class-Leading 33-Litre Dual-Helmet Underseat Storage', 'External Front Fuel Tank & Infinity Signature LED Lightbar'],
  },
  {
    id: 'tvs-jupiter-125',
    modelName: 'TVS Jupiter 125 SmartXonnect',
    brand: 'TVS',
    brandId: 'tvs',
    category: 'Scooter',
    engineCc: '124.8cc',
    mileage: '50 - 55 kmpl',
    tagline: 'Zyada Space, Zyada Mileage with Huge 33L Underseat Boot',
    brochureFile: '/brochures/tvs-jupiter-125-brochure.pdf',
    fileSize: '7.7 MB',
    highlights: ['Industry Largest 33-Litre Underseat Storage (Fits 2 Full Helmets)', 'Front Glove Box with 2-Litre Capacity & Mobile USB Port', 'Body Balance Technology with Telescopic & Gas-Filled Shocks'],
  },
  {
    id: 'tvs-ntorq',
    modelName: 'TVS NTORQ 125 / Race XP',
    brand: 'TVS',
    brandId: 'tvs',
    category: 'Scooter',
    engineCc: '124.8cc 3-Valve CVTi',
    mileage: '45 - 50 kmpl',
    tagline: 'Performance Maxi-Scooter with Race & Street Riding Modes',
    brochureFile: '/brochures/tvs-ntorq-125-brochure.pdf',
    fileSize: '3.6 MB',
    highlights: ['Dual Riding Modes: Race Mode (98 km/h top speed) & Street Mode', 'TVS SmartXonnect with 60+ Connected App Telemetry Features', 'Stealth Aircraft-Inspired Aerodynamic Styling & Signature Exhaust Roar'],
  },
  {
    id: 'tvs-raider',
    modelName: 'TVS Raider 125 SmartXonnect',
    brand: 'TVS',
    brandId: 'tvs',
    category: 'Sport / Executive',
    engineCc: '124.8cc 3-Valve Oil-Cooled',
    mileage: '60 - 65 kmpl',
    tagline: 'Naked Streetfighter Style with Segment-First Riding Modes',
    brochureFile: '/brochures/tvs-raider-125-brochure.pdf',
    fileSize: '1.3 MB',
    highlights: ['Segment-First Eco & Power Riding Modes', '5-inch Full Color TFT Screen with Voice Assist & Navigation', 'Underseat Helmet Storage & Monoshock 5-Step Suspension'],
  },
];

/**
 * Generates the official WhatsApp brochure dispatch text with customer greeting,
 * product brochure links, dealership contact, and showroom location.
 */
export function generateWhatsAppBrochureMessage(
  customerName: string,
  selectedBrochure: ProductBrochure,
  enquiryType: string = 'On-Road Price Quote & E-Brochure'
): string {
  const host = typeof window !== 'undefined' ? window.location.origin : 'https://www.kovaimotorbikes.com';
  const cleanName = customerName.trim() || 'Valued Customer';
  const brochureFullUrl = `${host}${selectedBrochure.brochureFile}`;

  return [
    `🏍️ *KMB KOVAI MOTOBIKES — SHOWROOM ENQUIRY* 🏍️`,
    ``,
    `Vanakkam *${cleanName}* sir/madam,`,
    `Thank you for visiting *KMB Kovai Motobikes* (Authorized Multi-Brand Dealership, Podanur, Coimbatore)!`,
    ``,
    `We have received your enquiry for *${selectedBrochure.brand} ${selectedBrochure.modelName}* (${enquiryType}).`,
    ``,
    `📄 *OFFICIAL E-BROCHURE DOWNLOAD:*`,
    `👉 *Link:* ${brochureFullUrl}`,
    `*(PDF Size: ${selectedBrochure.fileSize} · High Resolution)*`,
    ``,
    `✨ *VEHICLE HIGHLIGHTS:*`,
    `• Engine: ${selectedBrochure.engineCc}`,
    `• Real-World Mileage: ${selectedBrochure.mileage}`,
    `• Top Feature: ${selectedBrochure.highlights[0]}`,
    ``,
    `🎁 *EXCLUSIVE KMB COIMBATORE OFFERS:*`,
    `• ⚡ *Same-Day TN Delivery* (TN-37, TN-38, TN-66 RTO on-spot registration)`,
    `• 💰 *Low Down Payment* starting from ₹1,999* (TVS Credit, HDFC, Chola)`,
    `• 🔄 *Extra ₹5,000 Exchange Bonus* on your old scooter/bike`,
    `• 🛡️ *Complimentary Family Safety Kit* (ISI Helmet + Steel Guard + 5 Free Services)`,
    ``,
    `📍 *Showroom Location:*`,
    `100/100, Podanur Main Road, Opposite By Rasi Food, Coimbatore - 641023`,
    `📞 *Sales & Test Ride Helpline:* +91 78710 99911`,
    `🕒 *Showroom Timings:* 9:00 AM – 8:30 PM (Open All 7 Days)`,
    ``,
    `Reply to this message to book your complimentary doorstep or showroom test ride today! 🙏`,
  ].join('\n');
}

/**
 * Helper to build the direct WhatsApp API link for a customer number
 */
export function buildWhatsAppLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  // Default to India country code 91 if 10 digits
  const fullPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  const encoded = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${fullPhone}&text=${encoded}`;
}

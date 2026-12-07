export interface Bike {
  id: string;
  name: string;
  brand: string;
  category: 'Scooter' | 'Commuter' | 'Executive' | 'Electric';
  tagline: string;
  price: number; // Ex-showroom INR
  priceDisplay: string;
  onRoadPriceEst: number;
  engineCc: number;
  power: string;
  torque: string;
  mileage: string;
  topSpeed: string;
  kerbWeight: string;
  fuelCapacity: string;
  fuelType: 'Petrol' | 'Electric';
  transmission: string;
  brakes: string;
  seatHeight: string;
  image: string;
  gallery: string[];
  colors: { name: string; hex: string }[];
  isNewArrival?: boolean;
  isFeatured?: boolean;
  highlights: string[];
  description: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  origin: string;
  founded: string;
  tagline: string;
  logoText: string;
  accentColor: string;
}

export const BRANDS: BrandInfo[] = [
  { id: 'honda', name: 'Honda', origin: 'Tokyo, Japan', founded: '1948', tagline: 'The Power of Dreams', logoText: 'HONDA', accentColor: '#C62828' },
  { id: 'tvs', name: 'TVS Motor', origin: 'Hosur, Tamil Nadu', founded: '1978', tagline: 'Inspiring Mobility', logoText: 'TVS', accentColor: '#1A365D' },
  { id: 'hero', name: 'Hero MotoCorp', origin: 'New Delhi, India', founded: '1984', tagline: 'Bharosa Aapka, Saath Humara', logoText: 'HERO', accentColor: '#C62828' },
  { id: 'suzuki', name: 'Suzuki', origin: 'Hamamatsu, Japan', founded: '1909', tagline: 'Way of Life!', logoText: 'SUZUKI', accentColor: '#0D47A1' },
  { id: 'yamaha', name: 'Yamaha', origin: 'Iwata, Japan', founded: '1955', tagline: 'Revs Your Heart', logoText: 'YAMAHA', accentColor: '#1A365D' },
];

export const BIKES: Bike[] = [
  {
    id: 'honda-activa-6g',
    name: 'Honda Activa 6G',
    brand: 'Honda',
    category: 'Scooter',
    tagline: 'Coimbatore\'s #1 Family Scooter with Silent ACG Start',
    price: 76234,
    priceDisplay: '₹ 76,234',
    onRoadPriceEst: 94500,
    engineCc: 110,
    power: '7.84 PS @ 8000 rpm',
    torque: '8.90 Nm @ 5500 rpm',
    mileage: '55 kmpl',
    topSpeed: '85 km/h',
    kerbWeight: '106 kg',
    fuelCapacity: '5.3 L',
    fuelType: 'Petrol',
    transmission: 'Automatic (CVT)',
    brakes: 'Combi-Brake System (CBS) with Equalizer, 130mm Drum',
    seatHeight: '692 mm',
    image: '/images/family_scooter_hero.jpg',
    gallery: [
      '/images/family_scooter_hero.jpg',
      '/images/kmb_showroom_interior.jpg',
      '/images/tvs_jupiter_scooter.jpg'
    ],
    colors: [
      { name: 'Decent Blue Metallic', hex: '#1E3A8A' },
      { name: 'Pearl Siren Blue', hex: '#0284C7' },
      { name: 'Pearl Precious White', hex: '#F8FAFC' },
      { name: 'Matte Axis Grey Metallic', hex: '#374151' },
      { name: 'Rebel Red Metallic', hex: '#B91C1C' }
    ],
    isFeatured: true,
    isNewArrival: false,
    highlights: [
      'eSP Technology with Programmed Fuel Injection (PGM-FI)',
      'Silent Start with ACG Motor & Engine Start/Stop Switch',
      'Telescopic Front Suspension for smooth Coimbatore roads',
      'External Fuel Fill with One-Touch Multi-Function Key'
    ],
    description: 'The definitive family scooter across Tamil Nadu. The Honda Activa 6G delivers unmatched reliability, silky-smooth engine refinement, comfortable seating for daily family commutes, and remarkable mileage.'
  },
  {
    id: 'tvs-jupiter-125',
    name: 'TVS Jupiter 125',
    brand: 'TVS',
    category: 'Scooter',
    tagline: 'Zyada Ka Fayda - Largest 33L Boot & Front Fuel Lid',
    price: 86400,
    priceDisplay: '₹ 86,400',
    onRoadPriceEst: 104200,
    engineCc: 125,
    power: '8.15 PS @ 6500 rpm',
    torque: '10.5 Nm @ 4500 rpm',
    mileage: '53 kmpl',
    topSpeed: '90 km/h',
    kerbWeight: '108 kg',
    fuelCapacity: '5.1 L',
    fuelType: 'Petrol',
    transmission: 'Automatic (CVTi)',
    brakes: 'Synchronized Braking Tech (SBT), Front 220mm Disc / Rear Drum',
    seatHeight: '765 mm',
    image: '/images/tvs_jupiter_scooter.jpg',
    gallery: [
      '/images/tvs_jupiter_scooter.jpg',
      '/images/family_scooter_hero.jpg',
      '/images/kmb_showroom_interior.jpg'
    ],
    colors: [
      { name: 'Dawn Orange', hex: '#EA580C' },
      { name: 'Indiblue', hex: '#1D4ED8' },
      { name: 'Pristine White', hex: '#F1F5F9' },
      { name: 'Titanium Grey', hex: '#4B5563' }
    ],
    isFeatured: true,
    isNewArrival: true,
    highlights: [
      'Huge 33-Litre underseat storage fits 2 full-face helmets',
      'Front external fuel filling - no need to get down at petrol bunks',
      'IntelliGO start-stop fuel saving technology',
      'Metal Max all-metal body durability'
    ],
    description: 'Designed for practical Tamil families, the TVS Jupiter 125 offers best-in-class underseat space, progressive disc braking, plush dual-tone long seat, and superior low-end pickup for Kovai city traffic.'
  },
  {
    id: 'hero-splendor-plus-xtec',
    name: 'Hero Splendor Plus XTEC',
    brand: 'Hero',
    category: 'Commuter',
    tagline: 'Undisputed Mileage Legend of Tamil Nadu - 70+ kmpl',
    price: 79911,
    priceDisplay: '₹ 79,911',
    onRoadPriceEst: 93500,
    engineCc: 97,
    power: '8.02 PS @ 8000 rpm',
    torque: '8.05 Nm @ 6000 rpm',
    mileage: '72 kmpl',
    topSpeed: '87 km/h',
    kerbWeight: '112 kg',
    fuelCapacity: '9.8 L',
    fuelType: 'Petrol',
    transmission: '4-Speed Constant Mesh Gearbox',
    brakes: 'Integrated Braking System (IBS) Drum',
    seatHeight: '785 mm',
    image: '/images/hero_splendor_commuter.jpg',
    gallery: [
      '/images/hero_splendor_commuter.jpg',
      '/images/honda_sp125_commuter.jpg',
      '/images/kmb_showroom_interior.jpg'
    ],
    colors: [
      { name: 'Sparkling Beta Blue', hex: '#2563EB' },
      { name: 'Black with Silver Graphics', hex: '#18181B' },
      { name: 'Canvas Black Matte', hex: '#27272A' },
      { name: 'Pearl White', hex: '#FAFAFA' }
    ],
    isFeatured: true,
    isNewArrival: false,
    highlights: [
      'i3S Idle Stop-Start System for extreme fuel economy',
      'Full Digital Speedometer with Bluetooth Call & SMS alerts',
      'Built-in USB Mobile Phone Charger for daily commuters',
      'Legendary low maintenance and supreme resale value in Tamil Nadu'
    ],
    description: 'The king of daily commuting in Coimbatore, Pollachi, and Tiruppur. Hero Splendor Plus XTEC combines timeless reliability, phenomenal 70+ kmpl mileage, and modern Bluetooth tech with unbeatable running economy.'
  },
  {
    id: 'suzuki-access-125',
    name: 'Suzuki Access 125',
    brand: 'Suzuki',
    category: 'Scooter',
    tagline: 'Premium Style, Effortless Power & Smooth Japanese Engineering',
    price: 82200,
    priceDisplay: '₹ 82,200',
    onRoadPriceEst: 101500,
    engineCc: 124,
    power: '8.7 PS @ 6750 rpm',
    torque: '10.0 Nm @ 5500 rpm',
    mileage: '52 kmpl',
    topSpeed: '92 km/h',
    kerbWeight: '103 kg',
    fuelCapacity: '5.0 L',
    fuelType: 'Petrol',
    transmission: 'Automatic (CVT)',
    brakes: 'Combined Brake System with Front Disc',
    seatHeight: '773 mm',
    image: '/images/suzuki_access_125.jpg',
    gallery: [
      '/images/suzuki_access_125.jpg',
      '/images/family_scooter_hero.jpg',
      '/images/kmb_showroom_interior.jpg'
    ],
    colors: [
      { name: 'Solid Ice Green / Pearl Mirage White', hex: '#A7F3D0' },
      { name: 'Pearl Shining Beige / Royal Bronze', hex: '#D4B996' },
      { name: 'Metallic Matte Black', hex: '#18181B' },
      { name: 'Pearl Mirage White with Tan Seat', hex: '#FFFFFF' }
    ],
    isFeatured: true,
    isNewArrival: false,
    highlights: [
      'Suzuki Eco Performance (SEP) engine with peppy throttle response',
      'Bluetooth Ride Connect with Turn-by-Turn GPS Navigation',
      'Classic retro chrome circular headlamp & mirrors styling',
      'Lightweight 103 kg chassis for effortless handling by all family members'
    ],
    description: 'Tamil Nadu\'s favorite 125cc scooter. Suzuki Access 125 combines elegant European-inspired styling, crisp acceleration, lightweight balance, and high fuel economy for office commutes and family shopping.'
  },
  {
    id: 'honda-sp-125',
    name: 'Honda SP 125',
    brand: 'Honda',
    category: 'Executive',
    tagline: 'Sporty Executive 125cc Bike with 65 kmpl Mileage',
    price: 87468,
    priceDisplay: '₹ 87,468',
    onRoadPriceEst: 106200,
    engineCc: 124,
    power: '10.87 PS @ 7500 rpm',
    torque: '10.9 Nm @ 6000 rpm',
    mileage: '65 kmpl',
    topSpeed: '100 km/h',
    kerbWeight: '116 kg',
    fuelCapacity: '11.2 L',
    fuelType: 'Petrol',
    transmission: '5-Speed Manual Smooth Mesh',
    brakes: 'CBS with Front 240mm Petal Disc',
    seatHeight: '790 mm',
    image: '/images/honda_sp125_commuter.jpg',
    gallery: [
      '/images/honda_sp125_commuter.jpg',
      '/images/hero_splendor_commuter.jpg',
      '/images/kmb_showroom_interior.jpg'
    ],
    colors: [
      { name: 'Imperial Red Metallic', hex: '#991B1B' },
      { name: 'Black with Sporty Blue Decals', hex: '#1E40AF' },
      { name: 'Matte Marvel Blue Metallic', hex: '#0284C7' },
      { name: 'Heavy Grey Metallic', hex: '#4B5563' }
    ],
    isFeatured: true,
    isNewArrival: true,
    highlights: [
      'Advanced 5-speed transmission for smooth highway cruising on Avinashi Road',
      'Full LED headlamp with sharp aerodynamic tank shrouds',
      'Real-time mileage, distance-to-empty, and gear position indicator',
      'Combi-Brake System with equalizer for safe emergency stops'
    ],
    description: 'The preferred choice for college students and executive office professionals in Coimbatore. The Honda SP 125 pairs sharp muscular looks and LED lighting with outstanding 65 kmpl economy and butter-smooth gearshifts.'
  },
  {
    id: 'tvs-iqube-electric',
    name: 'TVS iQube Electric (3.4 kWh)',
    brand: 'TVS',
    category: 'Electric',
    tagline: 'Smart Connected Family EV - ₹0.25/km Running Cost',
    price: 117299,
    priceDisplay: '₹ 1,17,299',
    onRoadPriceEst: 126500,
    engineCc: 0,
    power: '4.4 kW Peak Power (BLDC Hub Motor)',
    torque: '33 Nm @ Wheel',
    mileage: '100 km / Full Charge',
    topSpeed: '78 km/h',
    kerbWeight: '118 kg',
    fuelCapacity: '3.4 kWh IP67 Battery Pack',
    fuelType: 'Electric',
    transmission: 'Direct Drive Automatic',
    brakes: 'Regenerative Braking + Front Disc (220mm)',
    seatHeight: '770 mm',
    image: '/images/tvs_iqube_electric.jpg',
    gallery: [
      '/images/tvs_iqube_electric.jpg',
      '/images/family_scooter_hero.jpg',
      '/images/kmb_showroom_interior.jpg'
    ],
    colors: [
      { name: 'Pearl White with Black Dual Tone', hex: '#F8FAFC' },
      { name: 'Titanium Grey Gloss', hex: '#334155' },
      { name: 'Mint Blue', hex: '#38BDF8' }
    ],
    isFeatured: true,
    isNewArrival: true,
    highlights: [
      'Certified 100 km real-world IDC range per charge',
      'Q-Park Assist reverse mode for effortless tight parking',
      '7-inch SmartXonnect TFT screen with geo-fencing & live navigation',
      'Save over ₹30,000 every year compared to petrol scooters'
    ],
    description: 'Say goodbye to petrol station queues in Coimbatore. The TVS iQube Electric delivers silent, vibration-free family commuting with smart phone connectivity, fast home charging, and trusted TVS service support.'
  }
];

export interface Review {
  id: string;
  name: string;
  location: string;
  bikePurchased: string;
  rating: number;
  review: string;
  date: string;
  avatar: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'S. Karthik Kumar',
    location: 'Gandhipuram, Coimbatore',
    bikePurchased: 'Honda Activa 6G DLX',
    rating: 5,
    review: 'Booked the Activa 6G for my father at KMB Kovai Motobikes. TN-37 registration and vehicle delivery were completed within 3 hours. Excellent staff behavior and transparent pricing with no hidden charges!',
    date: 'February 2026',
    avatar: 'KK'
  },
  {
    id: 'rev-2',
    name: 'M. Soundararajan',
    location: 'RS Puram, Coimbatore',
    bikePurchased: 'TVS Jupiter 125 Disc',
    rating: 5,
    review: 'Exchanged our 8-year-old scooter and received a genuine exchange valuation plus an immediate ₹5,000 bonus. The front fuel filling and huge boot space in the Jupiter 125 are a boon for daily family grocery shopping.',
    date: 'January 2026',
    avatar: 'SR'
  },
  {
    id: 'rev-3',
    name: 'P. Vigneshwaran',
    location: 'Peelamedu / Saravanampatti',
    bikePurchased: 'Hero Splendor Plus XTEC',
    rating: 5,
    review: 'Traveling daily 45 km for my textile mill shift in Tiruppur. The Splendor XTEC easily gives 68+ kmpl mileage. KMB team arranged instant loan through TVS Credit with just ₹1,999 down payment.',
    date: 'March 2026',
    avatar: 'VW'
  },
  {
    id: 'rev-4',
    name: 'K. Divya Lakshmi',
    location: 'Singanallur, Coimbatore',
    bikePurchased: 'Suzuki Access 125 Special Edition',
    rating: 5,
    review: 'Took test rides of both Activa and Access side by side at KMB showroom. The staff patiently explained all features. Received free ISI helmet, full chrome safety guard, and first service coupon on delivery.',
    date: 'February 2026',
    avatar: 'DL'
  }
];

export interface DealershipOffer {
  id: string;
  title: string;
  subtitle: string;
  benefit: string;
  validity: string;
  code: string;
  tag: string;
}

export const OFFERS: DealershipOffer[] = [
  {
    id: 'off-1',
    title: 'Kovai Mega Two-Wheeler Exchange Mela',
    subtitle: 'Exchange any old scooter or commuter bike in any condition',
    benefit: 'Spot on-table valuation + Extra ₹5,000 Exchange Bonus on new bikes & scooters',
    validity: 'Limited period offer for Coimbatore & surrounding regions',
    code: 'KMB-KOVAI-EXCHANGE',
    tag: 'Exchange Offer'
  },
  {
    id: 'off-2',
    title: 'Low Down Payment Starting ₹1,999*',
    subtitle: 'Pre-approved tie-ups with TVS Credit, HDFC, Chola & Shriram Finance',
    benefit: '100% On-Road Funding with minimal KYC and same-day loan approval',
    validity: 'Available across all scooters and 100cc-125cc commuters',
    code: 'KMB-EASY-EMI',
    tag: 'Finance Scheme'
  },
  {
    id: 'off-3',
    title: 'Complimentary Family Safety & Care Kit',
    subtitle: 'Free accessories package with every two-wheeler purchase',
    benefit: 'ISI Certified Helmet + Full Steel Safety Bumper Guard + 5 Free Service Coupons',
    validity: 'First 100 bookings this month at KMB Coimbatore',
    code: 'KMB-FAMILY-PACK',
    tag: 'Free Kit'
  },
  {
    id: 'off-4',
    title: '5-Year KMB Engine & Warranty Shield',
    subtitle: 'Comprehensive manufacturer warranty extension + Free TN Roadside Assist',
    benefit: 'Covers major engine components and 24x7 breakdown support across Tamil Nadu',
    validity: 'Standard with all new scooter & commuter bookings',
    code: 'KMB-SHIELD-TN',
    tag: 'Warranty Pack'
  }
];

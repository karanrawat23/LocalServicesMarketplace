export const serviceCategories = [
  { id: 'electrician', name: 'Electricians', icon: 'Zap', description: 'Wiring, repairs, appliance installations & emergencies' },
  { id: 'plumber', name: 'Plumbers', icon: 'Wrench', description: 'Leak repairs, pipe installations, drainage & taps' },
  { id: 'mechanic', name: 'Mechanics', icon: 'Car', description: 'Bike/car servicing, breakdown help & maintenance' },
  { id: 'tutor', name: 'Tutors', icon: 'GraduationCap', description: 'School, college, coding, math & language coaching' },
  { id: 'cleaning', name: 'Home Cleaning', icon: 'Sparkles', description: 'Deep home cleaning, sofa & kitchen sanitization' },
  { id: 'carpenter', name: 'Carpentry', icon: 'Hammer', description: 'Furniture making, repair, hinges & wood polishing' },
  { id: 'appliance', name: 'Appliance Repair', icon: 'Tv', description: 'AC, refrigerator, washing machine & microwave care' },
  { id: 'painter', name: 'Painters', icon: 'Paintbrush', description: 'Interior/exterior painting & waterproof treatment' }
];

export function sNameMatch(a, b) {
  if (!a || !b) return false;
  const cleanA = a.toLowerCase().trim();
  const cleanB = b.toLowerCase().trim();
  if (cleanA === cleanB) return true;
  if (cleanA.endsWith('s') && cleanA.slice(0, -1) === cleanB) return true;
  if (cleanB.endsWith('s') && cleanB.slice(0, -1) === cleanA) return true;
  return false;
}

export function calculateCategoryCounts(categories = serviceCategories, services = sampleServices, isDemo = false) {
  const serviceList = Array.isArray(services) ? services : [];
  return categories.map(cat => {
    const catId = (cat.id || cat.code || '').toLowerCase().trim();
    const catName = (cat.name || '').toLowerCase().trim();

    const count = serviceList.filter(s => {
      const sCat = (s.category || s.categoryCode || '').toLowerCase().trim();
      const sCatName = (s.categoryName || '').toLowerCase().trim();
      return (
        sCat === catId ||
        sCatName === catName ||
        sCat === catName ||
        sNameMatch(sCat, catId) ||
        sNameMatch(sCatName, catName)
      );
    }).length;

    const countLabel = count === 1
      ? (isDemo ? '1 Available (Demo)' : '1 Available')
      : (isDemo ? `${count} Available (Demo)` : `${count} Available`);

    return {
      ...cat,
      id: cat.id || cat.code,
      code: cat.code || cat.id,
      serviceCount: count,
      count: countLabel
    };
  });
}

export const sampleServices = [
  {
    id: 1,
    name: 'Ramesh Sharma',
    category: 'electrician',
    categoryName: 'Electricians',
    title: 'Certified Master Electrician & Wiring Expert',
    locality: 'Indiranagar',
    city: 'Bengaluru',
    price: 299,
    priceUnit: 'per hour',
    rating: 4.9,
    reviewCount: 128,
    experience: '8+ years',
    phone: '+91 98765 43210',
    availability: 'Available Today',
    verified: true,
    description: 'Specializes in residential electrical troubleshooting, short circuits, switchboard replacements, ceiling fan installations, and inverter setups.'
  },
  {
    id: 2,
    name: 'Priya Nair',
    category: 'tutor',
    categoryName: 'Tutors',
    title: 'Mathematics, Physics & Python Tutor',
    locality: 'Koramangala',
    city: 'Bengaluru',
    price: 500,
    priceUnit: 'per hour',
    rating: 5.0,
    reviewCount: 94,
    experience: '5+ years',
    phone: '+91 98450 12345',
    availability: 'Evenings & Weekends',
    verified: true,
    description: 'M.Sc. graduate offering personalized 1-on-1 coaching for 10th-12th standard CBSE/ICSE boards, plus introductory programming for college students.'
  },
  {
    id: 3,
    name: 'Suresh Patil',
    category: 'mechanic',
    categoryName: 'Mechanics',
    title: 'Two-Wheeler & Multi-Brand Car Mechanic',
    locality: 'HSR Layout',
    city: 'Bengaluru',
    price: 350,
    priceUnit: 'base visit',
    rating: 4.8,
    reviewCount: 112,
    experience: '10+ years',
    phone: '+91 97312 88990',
    availability: 'On-demand & Emergency',
    verified: true,
    description: 'Doorstep bike oil change, brake adjustments, puncture fixing, battery replacement, and car breakdown diagnosis across HSR and nearby sectors.'
  },
  {
    id: 4,
    name: 'Amit Verma',
    category: 'plumber',
    categoryName: 'Plumbers',
    title: 'Sanitary & Plumbing Specialist',
    locality: 'Whitefield',
    city: 'Bengaluru',
    price: 249,
    priceUnit: 'per hour',
    rating: 4.7,
    reviewCount: 85,
    experience: '6+ years',
    phone: '+91 96112 34567',
    availability: 'Available Today',
    verified: true,
    description: 'Expertise in resolving high-pressure leakages, blocked pipelines, bathroom fittings, flush tank overhauls, and RO water filter connections.'
  },
  {
    id: 5,
    name: 'Sneha Mukherjee',
    category: 'cleaning',
    categoryName: 'Home Cleaning',
    title: 'Eco-Friendly Deep Home & Kitchen Cleaning',
    locality: 'BTM Layout',
    city: 'Bengaluru',
    price: 799,
    priceUnit: 'per visit',
    rating: 4.9,
    reviewCount: 150,
    experience: '4+ years',
    phone: '+91 99001 22334',
    availability: 'Next Day Booking',
    verified: true,
    description: 'Complete home sanitization using pet-safe, non-toxic products. Includes deep scrub of kitchen counters, chimney degreasing, and bathroom descaling.'
  },
  {
    id: 6,
    name: 'David Joseph',
    category: 'carpenter',
    categoryName: 'Carpentry',
    title: 'Custom Furniture Making & Wood Restoration',
    locality: 'Marathahalli',
    city: 'Bengaluru',
    price: 400,
    priceUnit: 'per hour',
    rating: 4.8,
    reviewCount: 73,
    experience: '12+ years',
    phone: '+91 94480 66778',
    availability: 'Available on Call',
    verified: true,
    description: 'Modular kitchen adjustments, wardrobe latch fixes, bespoke study tables, lock installations, and timber polish with precision finishing.'
  }
];

export const sampleProducts = [
  {
    id: 101,
    title: 'Bosch GSB 500W Impact Drill Kit with 100 Accessories',
    category: 'Tools & Hardware',
    price: 2199,
    originalPrice: 3800,
    condition: 'Like New',
    locality: 'Indiranagar',
    city: 'Bengaluru',
    sellerName: 'Ajay Hardware & Tools',
    sellerRole: 'SELLER',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80',
    description: 'Barely used professional drill kit. Includes hammer drill, masonry drill bits, screwdriver bits, and sturdy carrying case. Tested and working perfectly.'
  },
  {
    id: 102,
    title: 'Computer Science Textbooks Combo (Data Structures + OS + DBMS)',
    category: 'Books & Stationery',
    price: 650,
    originalPrice: 1600,
    condition: 'Good',
    locality: 'Koramangala',
    city: 'Bengaluru',
    sellerName: 'Rahul S.',
    sellerRole: 'SELLER',
    rating: 5.0,
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
    description: 'Standard VTU / BCA reference books in clean condition with no missing pages. Great for semester exams and technical interview preparations.'
  },
  {
    id: 103,
    title: 'Ergonomic High-Back Mesh Study / Office Chair',
    category: 'Furniture',
    price: 3200,
    originalPrice: 6500,
    condition: 'Excellent',
    locality: 'HSR Layout',
    city: 'Bengaluru',
    sellerName: 'Vikram K.',
    sellerRole: 'SELLER',
    rating: 4.7,
    imageUrl: 'https://images.unsplash.com/photo-1580481077195-c89b4f4c6b8c?auto=format&fit=crop&w=600&q=80',
    description: 'Breathable mesh back with lumbar support, smooth rolling casters, and pneumatic height adjustment. 6 months old, moving out sale.'
  },
  {
    id: 104,
    title: 'Philips 24-inch Full HD IPS LED Monitor (75Hz, HDMI & VGA)',
    category: 'Electronics',
    price: 4999,
    originalPrice: 8990,
    condition: 'Like New',
    locality: 'BTM Layout',
    city: 'Bengaluru',
    sellerName: 'Karthik Tech',
    sellerRole: 'SELLER',
    rating: 4.9,
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
    description: 'Crisp 1080p display with anti-glare screen. Zero dead pixels. Includes HDMI cable and power adapter. Ideal for coding and dual-monitor setup.'
  },
  {
    id: 105,
    title: 'Milton 1800W Smart Induction Cooktop with Timer',
    category: 'Home Appliances',
    price: 1450,
    originalPrice: 2800,
    condition: 'Very Good',
    locality: 'Whitefield',
    city: 'Bengaluru',
    sellerName: 'Pooja R.',
    sellerRole: 'SELLER',
    rating: 4.6,
    imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Energy-efficient induction cooktop with pre-set Indian cooking modes. Perfect for student PGs and bachelor apartments.'
  },
  {
    id: 106,
    title: 'Hero Sprint 21-Speed Alloy Mountain Bicycle (Dual Disc)',
    category: 'Sports & Fitness',
    price: 5800,
    originalPrice: 11500,
    condition: 'Good',
    locality: 'Electronic City',
    city: 'Bengaluru',
    sellerName: 'Sandeep M.',
    sellerRole: 'SELLER',
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=600&q=80',
    description: 'Front suspension with Shimano 21 gears, dual mechanical disc brakes. Serviced last month. Comes with bell, lock and mudguards.'
  }
];

export const sampleRentals = [
  {
    id: 201,
    title: 'Green Meadows Luxury PG for Men',
    type: 'PG / Co-Living',
    sharing: 'Single & Double Sharing',
    rent: 9500,
    deposit: 15000,
    locality: 'Koramangala 4th Block',
    city: 'Bengaluru',
    ownerName: 'Rajesh Kumar',
    ownerPhone: '+91 98440 33221',
    rating: 4.8,
    amenities: ['3 Times Homestyle Food', 'High-Speed Wi-Fi', 'Washing Machine', 'Daily Housekeeping', '24/7 Power Backup', 'RO Drinking Water'],
    imageUrl: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80',
    description: 'Walking distance from major tech hubs, cafes, and bus stops. Clean and hygienic rooms with attached bathrooms and individual study tables.'
  },
  {
    id: 202,
    title: 'Sunshine Premium PG for Women',
    type: 'PG / Co-Living',
    sharing: 'Twin & Triple Sharing',
    rent: 10500,
    deposit: 18000,
    locality: 'HSR Layout Sector 2',
    city: 'Bengaluru',
    ownerName: 'Sunita Rao',
    ownerPhone: '+91 99002 44556',
    rating: 4.9,
    amenities: ['North & South Indian Food', 'Biometric & CCTV Security', 'AC Rooms Available', 'High-Speed Wi-Fi', 'Gym Access', 'Refrigerator'],
    imageUrl: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80',
    description: 'Safe and secure living space for students and working professionals. 24x7 security warden, hygienic food, and tranquil study lounge.'
  },
  {
    id: 203,
    title: 'Spacious 1BHK Semi-Furnished Independent Flat',
    type: 'Apartment / Flat',
    sharing: 'Private 1BHK',
    rent: 18000,
    deposit: 50000,
    locality: 'Indiranagar (Near CMH Road Metro)',
    city: 'Bengaluru',
    ownerName: 'M. Venkat',
    ownerPhone: '+91 98860 11990',
    rating: 4.7,
    amenities: ['Wardrobes & Modular Kitchen', 'Covered Two-Wheeler Parking', '24/7 Water Supply', 'Private Balcony', 'Separate Electric Meter'],
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    description: 'Well-ventilated East-facing 1BHK on the 2nd floor. Walking distance from Metro station, supermarkets, and restaurants. No broker fee.'
  },
  {
    id: 204,
    title: 'Budget Studio Room with Attached Bath for Students',
    type: 'Room / Studio',
    sharing: 'Single Occupancy',
    rent: 7000,
    deposit: 12000,
    locality: 'BTM Layout 1st Stage',
    city: 'Bengaluru',
    ownerName: 'Narayana Gowda',
    ownerPhone: '+91 94490 88771',
    rating: 4.6,
    amenities: ['Attached Washroom', 'Unlimited Wi-Fi', 'Water Purifier on Floor', '24hr Hot Water (Geyser)', 'No Strict Curfew'],
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    description: 'Ideal independent room for college students. Located right behind coaching centers and food streets. Affordable rent and flexible deposit.'
  }
];

export const platformRoles = [
  { id: 'CUSTOMER', label: 'Customer', desc: 'Browse services, buy marketplace items & book rental rooms' },
  { id: 'SERVICE_PROVIDER', label: 'Service Provider', desc: 'Offer electrician, plumbing, mechanic, tutor & repair services' },
  { id: 'SELLER', label: 'Marketplace Seller', desc: 'List new or pre-owned products for local buyers' },
  { id: 'PROPERTY_OWNER', label: 'Property Owner', desc: 'List PGs, rooms, flats & manage student/tenant bookings' },
  { id: 'ADMIN', label: 'Platform Admin', desc: 'Manage users, approvals, listings & complaint administration' }
];

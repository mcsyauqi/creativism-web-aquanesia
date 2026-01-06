export const portfolioStyles = ['All', 'Iwagumi', 'Nature', 'Dutch', 'Jungle', 'Biotope', 'Nano'];

export const portfolioProjects = [
  {
    id: 1,
    name: 'Serene Valley',
    style: 'Iwagumi',
    size: '90x45x45cm',
    location: 'Private Residence, Menteng',
    locationType: 'Home',
    description: 'Minimalist Iwagumi dengan fokus pada negative space dan balance. Menggunakan Seiryu stone sebagai main stone arrangement dengan Monte Carlo carpet yang lush.',
    highlights: [
      'Minimalist dengan Seiryu stone arrangement',
      'Dense Monte Carlo carpet',
      'School of Galaxy Rasboras',
      'Crystal clear water dengan CO2 injection'
    ],
    equipment: [
      'ADA 90P Rimless Tank',
      'Chihiros WRGB II 90cm',
      'CO2 Art Pro-Elite Regulator',
      'Eheim Classic 350',
      'ADA Amazonia Ver.2'
    ],
    plants: ['Monte Carlo', 'Eleocharis Mini'],
    fish: ['Celestial Pearl Danio (Galaxy Rasbora) x30', 'Amano Shrimp x10'],
    testimonial: {
      text: 'AquaNesia transformed my living room. The tank is the focal point yang semua tamu comment on. Maintenance service mereka juga excellent.',
      author: 'Budi Santoso',
      role: 'Homeowner'
    },
    images: [
      'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1200',
      'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1200',
      'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1200',
    featured: true
  },
  {
    id: 2,
    name: 'Amazon Morning',
    style: 'Nature',
    size: '150x60x60cm',
    location: 'Restaurant, Kemang',
    locationType: 'Commercial',
    description: 'Large nature aquarium yang menjadi centerpiece restaurant. Driftwood arrangement dengan lush stem plants menciptakan feeling Amazon riverbank di pagi hari.',
    highlights: [
      'Massive Manzanita driftwood centerpiece',
      'Variety of stem plants dengan color gradient',
      'Large school of tetras',
      'Natural biotope feel'
    ],
    equipment: [
      'Custom 150P Ultra-Clear Tank',
      'Twinstar 1200S x2',
      'CO2 System dengan inline diffuser',
      'Eheim Pro 4+ 600',
      'Custom cabinet dengan sump'
    ],
    plants: ['Rotala Rotundifolia', 'Rotala H\'ra', 'Ludwigia Palustris', 'Cryptocoryne varieties', 'Java Fern', 'Anubias'],
    fish: ['Cardinal Tetra x100', 'Rummy Nose Tetra x50', 'Otocinclus x20', 'Amano Shrimp x30'],
    testimonial: {
      text: 'Our customers love it! The aquarium creates such a relaxing ambiance. AquaNesia\'s weekly maintenance keeps it always looking perfect.',
      author: 'Restaurant Tropicana',
      role: 'F&B Business'
    },
    images: [
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200',
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200',
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200',
    featured: true
  },
  {
    id: 3,
    name: 'Moss Kingdom',
    style: 'Nano',
    size: '30x30x30cm',
    location: 'Office Desk, SCBD',
    locationType: 'Office',
    description: 'Compact nano tank untuk office desk. Dense moss layout dengan shrimp colony menciptakan miniature ecosystem yang calming untuk work environment.',
    highlights: [
      'Dense moss coverage pada driftwood',
      'Thriving shrimp colony',
      'Low-tech setup - no CO2 needed',
      'Perfect desk companion'
    ],
    equipment: [
      'ADA 30C Cube Garden',
      'ONF Flat Nano',
      'Dennerle Scaper\'s Flow',
      'ADA Amazonia'
    ],
    plants: ['Christmas Moss', 'Flame Moss', 'Bucephalandra varieties', 'Anubias Nana Petite'],
    fish: ['Red Cherry Shrimp x30', 'Amano Shrimp x5'],
    testimonial: {
      text: 'Perfect stress reliever di meja kerja. Low maintenance tapi beautiful. Team AquaNesia helped design it perfectly for my small space.',
      author: 'Sarah Chen',
      role: 'Creative Director'
    },
    images: [
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200',
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200',
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200',
    featured: true
  },
  {
    id: 4,
    name: 'Dutch Paradise',
    style: 'Dutch',
    size: '120x50x50cm',
    location: 'Private Residence, PIK',
    locationType: 'Home',
    description: 'Classic Dutch style dengan focus pada plant variety dan color arrangement. Menggunakan "streets" technique untuk create depth.',
    highlights: [
      'Classic Dutch streets arrangement',
      '15+ plant species',
      'Vibrant color combinations',
      'High-tech setup dengan full automation'
    ],
    equipment: [
      'Custom 120P Tank',
      'Chihiros Vivid II x2',
      'CO2 Art Complete System',
      'Oase Biomaster Thermo 600',
      'Auto water change system'
    ],
    plants: ['Rotala varieties', 'Ludwigia varieties', 'Alternanthera Reineckii', 'Pogostemon', 'Limnophila', 'Hygrophila varieties'],
    fish: ['Rummy Nose Tetra x40', 'Otocinclus x15'],
    images: [
      'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1200',
      'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1200',
    featured: false
  },
  {
    id: 5,
    name: 'Jungle Cave',
    style: 'Jungle',
    size: '90x45x45cm',
    location: 'Dental Clinic, Sudirman',
    locationType: 'Commercial',
    description: 'Lush jungle style untuk waiting area dental clinic. Dense plants dan natural look untuk calming patient anxiety.',
    highlights: [
      'Overgrown jungle aesthetic',
      'Driftwood cave structure',
      'Dense plant coverage',
      'Calming presence untuk patients'
    ],
    equipment: [
      'ADA 90P',
      'Twinstar 900S',
      'CO2 System',
      'Eheim Classic 350'
    ],
    plants: ['Various Java Ferns', 'Bolbitis', 'Anubias varieties', 'Moss varieties', 'Cryptocoryne'],
    fish: ['Ember Tetra x30', 'Corydoras Habrosus x15', 'Red Cherry Shrimp x50'],
    images: [
      'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=1200',
      'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=1200',
    featured: false
  },
  {
    id: 6,
    name: 'Blackwater Biotope',
    style: 'Biotope',
    size: '120x45x45cm',
    location: 'Private Residence, Pondok Indah',
    locationType: 'Home',
    description: 'Authentic Southeast Asian blackwater biotope. Recreating natural habitat dengan botanicals dan native species.',
    highlights: [
      'Authentic blackwater parameters',
      'Native Southeast Asian species',
      'Botanical setup dengan leaves & pods',
      'Educational display'
    ],
    equipment: [
      'Custom 120P',
      'Chihiros A Series 120cm',
      'Eheim Pro 4+ 350',
      'Indian Almond Leaves, Alder Cones'
    ],
    plants: ['Cryptocoryne species', 'Java Fern', 'Bucephalandra'],
    fish: ['Chocolate Gourami x6', 'Harlequin Rasbora x30', 'Kuhli Loach x10'],
    images: [
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=1200',
      'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=1200',
    featured: false
  },
  {
    id: 7,
    name: 'Mountain Scape',
    style: 'Iwagumi',
    size: '60x30x36cm',
    location: 'Private Residence, BSD',
    locationType: 'Home',
    description: 'Compact Iwagumi dengan dramatic mountain-like rock arrangement. Perfect untuk first-time aquascapers.',
    highlights: [
      'Dramatic Dragon Stone arrangement',
      'Clean minimalist design',
      'Perfect beginner high-tech setup',
      'Easy maintenance'
    ],
    equipment: [
      'ADA 60P',
      'Chihiros WRGB II 60cm',
      'CO2 Art Pro-SE',
      'Eheim Classic 250'
    ],
    plants: ['HC Cuba carpet', 'Eleocharis Acicularis Mini'],
    fish: ['Green Neon Tetra x20', 'Amano Shrimp x10'],
    images: [
      'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=1200',
    featured: false
  },
  {
    id: 8,
    name: 'Forest Edge',
    style: 'Nature',
    size: '90x45x45cm',
    location: 'Hotel Lobby, Senayan',
    locationType: 'Commercial',
    description: 'Nature aquarium yang menggambarkan forest edge dengan driftwood dan variety of plants. Elegant focal point untuk hotel lobby.',
    highlights: [
      'Elegant driftwood arrangement',
      'Natural forest feeling',
      'Premium lobby centerpiece',
      'Weekly professional maintenance'
    ],
    equipment: [
      'Custom Ultra-Clear 90P',
      'Twinstar 900E RGB',
      'Full CO2 system',
      'Custom cabinet'
    ],
    plants: ['Rotala Green', 'Ludwigia Repens', 'Hygrophila Pinnatifida', 'Christmas Moss', 'Bucephalandra'],
    fish: ['Cardinal Tetra x50', 'Otocinclus x10'],
    images: [
      'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200'
    ],
    mainImage: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=1200',
    featured: false
  }
];

export const getFeaturedProjects = () => portfolioProjects.filter(p => p.featured);

export const beginnerGuides = [
  {
    id: 1,
    title: 'Aquascaping 101: Getting Started',
    description: 'Complete beginner\'s guide to starting your aquascaping journey. Learn the basics and avoid common mistakes.',
    readTime: '15 min',
    level: 'Beginner',
    topics: ['What is aquascaping?', 'Basic equipment', 'First steps', 'Common mistakes']
  },
  {
    id: 2,
    title: 'Choosing Your First Tank',
    description: 'Tank selection guide - size, shape, material, and what to consider based on your space and budget.',
    readTime: '10 min',
    level: 'Beginner',
    topics: ['Tank sizes', 'Glass types', 'Placement', 'Budget considerations']
  },
  {
    id: 3,
    title: 'Understanding the Nitrogen Cycle',
    description: 'The most important concept in fishkeeping. Learn how to properly cycle your tank before adding fish.',
    readTime: '12 min',
    level: 'Beginner',
    topics: ['Ammonia', 'Nitrite', 'Nitrate', 'Cycling methods']
  },
  {
    id: 4,
    title: 'Low-Tech vs High-Tech Setup',
    description: 'Understand the differences and choose the right approach for your lifestyle and goals.',
    readTime: '10 min',
    level: 'Beginner',
    topics: ['CO2 injection', 'Lighting needs', 'Maintenance level', 'Plant selection']
  },
  {
    id: 5,
    title: 'Essential Equipment Guide',
    description: 'Everything you need to start: filters, lights, heaters, and tools explained.',
    readTime: '20 min',
    level: 'Beginner',
    topics: ['Filtration', 'Lighting', 'CO2 systems', 'Maintenance tools']
  }
];

export const plantEncyclopedia = [
  {
    id: 1,
    name: 'Monte Carlo (Micranthemum tweediei)',
    commonName: 'Monte Carlo',
    category: 'Carpet',
    difficulty: 'Medium',
    light: 'Medium-High',
    co2: 'Recommended',
    growthRate: 'Medium',
    placement: 'Foreground',
    origin: 'Argentina',
    description: 'Popular carpet plant with small round leaves. Easier than HC Cuba but requires good lighting.',
    careTips: [
      'Plant in small portions for faster spread',
      'Ensure good light reaches substrate level',
      'CO2 helps significantly but not mandatory',
      'Trim regularly to maintain dense carpet'
    ]
  },
  {
    id: 2,
    name: 'Rotala Rotundifolia',
    commonName: 'Rotala',
    category: 'Stem',
    difficulty: 'Easy',
    light: 'Medium-High',
    co2: 'Optional',
    growthRate: 'Fast',
    placement: 'Background',
    origin: 'Southeast Asia',
    description: 'Versatile stem plant that develops pink/red coloration under high light.',
    careTips: [
      'Regular trimming encourages bushy growth',
      'Higher light = more red coloration',
      'Easy to propagate from cuttings',
      'Plant in groups for best effect'
    ]
  },
  {
    id: 3,
    name: 'Bucephalandra',
    commonName: 'Buce',
    category: 'Rhizome',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Not Required',
    growthRate: 'Slow',
    placement: 'Midground',
    origin: 'Borneo',
    description: 'Beautiful slow-growing plant with various leaf shapes and colors. Attach to hardscape.',
    careTips: [
      'Never bury the rhizome',
      'Attach to rocks or driftwood',
      'Patient - grows slowly but worth it',
      'Many color varieties available'
    ]
  },
  {
    id: 4,
    name: 'Java Moss (Taxiphyllum barbieri)',
    commonName: 'Java Moss',
    category: 'Moss',
    difficulty: 'Easy',
    light: 'Low-High',
    co2: 'Not Required',
    growthRate: 'Medium',
    placement: 'Any',
    origin: 'Southeast Asia',
    description: 'Most versatile and hardy moss. Can be attached to any surface.',
    careTips: [
      'Attach with super glue or thread',
      'Regular trimming keeps it healthy',
      'Great for shrimp breeding tanks',
      'Can grow in almost any conditions'
    ]
  },
  {
    id: 5,
    name: 'Anubias Nana',
    commonName: 'Anubias',
    category: 'Rhizome',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Not Required',
    growthRate: 'Slow',
    placement: 'Midground',
    origin: 'West Africa',
    description: 'Extremely hardy plant with thick leaves. Perfect for beginners.',
    careTips: [
      'Never bury rhizome in substrate',
      'Can handle low light conditions',
      'Prone to algae on leaves - keep clean',
      'Various sizes available'
    ]
  },
  {
    id: 6,
    name: 'Cryptocoryne Wendtii',
    commonName: 'Crypt Wendtii',
    category: 'Rosette',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Not Required',
    growthRate: 'Medium',
    placement: 'Midground',
    origin: 'Sri Lanka',
    description: 'Hardy rosette plant with wavy leaves. Multiple color variants available.',
    careTips: [
      'May melt initially - leaves will regrow',
      'Root feeder - use root tabs',
      'Don\'t move once established',
      'Available in green, brown, red varieties'
    ]
  }
];

export const aquascapeStyles = [
  {
    id: 'iwagumi',
    name: 'Iwagumi',
    origin: 'Japan',
    creator: 'Takashi Amano',
    description: 'Minimalist style focusing on rock arrangement following Japanese gardening principles. Usually features only 1-2 plant species with emphasis on negative space and balance.',
    characteristics: [
      'Stone-focused layout',
      'Odd number of rocks (usually 3 or 5)',
      'One main stone (Oyaishi) as focal point',
      'Minimal plant species (usually carpet only)',
      'Strong sense of balance and harmony'
    ],
    difficulty: 'Intermediate',
    maintenance: 'High',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800'
  },
  {
    id: 'nature',
    name: 'Nature Style',
    origin: 'Japan',
    creator: 'Takashi Amano',
    description: 'Recreates natural landscapes underwater. Uses rocks, driftwood, and variety of plants to create scenes reminiscent of mountains, forests, or hillsides.',
    characteristics: [
      'Natural appearance',
      'Combination of hardscape and plants',
      'Depth through plant arrangement',
      'Golden ratio composition',
      'Asymmetrical balance'
    ],
    difficulty: 'Advanced',
    maintenance: 'Medium-High',
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800'
  },
  {
    id: 'dutch',
    name: 'Dutch Style',
    origin: 'Netherlands',
    creator: 'Dutch aquarist community',
    description: 'Plant-focused style featuring many species arranged in rows or "streets". Emphasis on plant health, color contrast, and variety rather than hardscape.',
    characteristics: [
      'High plant diversity (10+ species)',
      'Color contrast and arrangement',
      'Terraced planting',
      'Streets and focal points',
      'Minimal visible hardscape'
    ],
    difficulty: 'Advanced',
    maintenance: 'High',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800'
  },
  {
    id: 'jungle',
    name: 'Jungle Style',
    origin: 'Various',
    creator: 'Community evolved',
    description: 'Wild, overgrown aesthetic with minimal trimming. Plants are allowed to grow freely creating a dense, natural jungle appearance.',
    characteristics: [
      'Dense plant growth',
      'Minimal trimming',
      'Natural, wild appearance',
      'Epiphyte plants on wood',
      'Lower maintenance than other styles'
    ],
    difficulty: 'Beginner-Intermediate',
    maintenance: 'Low-Medium',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800'
  },
  {
    id: 'biotope',
    name: 'Biotope',
    origin: 'Various',
    creator: 'Scientific approach',
    description: 'Recreates a specific natural habitat as accurately as possible. Plants, fish, and water parameters all match the chosen ecosystem.',
    characteristics: [
      'Scientifically accurate',
      'Region-specific species',
      'Matching water parameters',
      'Educational value',
      'Conservation awareness'
    ],
    difficulty: 'Intermediate-Advanced',
    maintenance: 'Variable',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800'
  }
];

export const workshops = [
  {
    id: 1,
    name: 'Beginner Aquascaping Workshop',
    description: 'Learn the fundamentals of aquascaping in this hands-on workshop. Create your own nano tank to take home!',
    duration: '4 hours',
    price: 'Rp 1.500.000',
    includes: ['30cm nano tank', 'Hardscape materials', 'Plants', 'Substrate', 'All tools provided', 'Light refreshments'],
    frequency: 'Monthly (2nd Saturday)',
    maxParticipants: 8,
    level: 'Beginner'
  },
  {
    id: 2,
    name: 'Advanced Masterclass',
    description: 'Deep dive into advanced techniques: complex hardscape, high-tech setups, competition-level aquascaping.',
    duration: '6 hours',
    price: 'Rp 2.500.000',
    includes: ['Advanced materials', 'Premium plants', 'Expert guidance', 'Lunch provided', 'Certificate'],
    frequency: 'Quarterly',
    maxParticipants: 6,
    level: 'Advanced'
  },
  {
    id: 3,
    name: 'Private Lesson',
    description: 'One-on-one session tailored to your specific needs and goals.',
    duration: '2 hours',
    price: 'Rp 1.000.000',
    includes: ['Personalized curriculum', 'Flexible scheduling', 'Can be done at your location', 'Follow-up support'],
    frequency: 'By appointment',
    maxParticipants: 1,
    level: 'All levels'
  }
];

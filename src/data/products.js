export const categories = [
  {
    id: 'plants',
    name: 'Aquatic Plants',
    description: 'Foreground, midground, background plants',
    icon: 'Leaf',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800'
  },
  {
    id: 'fish',
    name: 'Freshwater Fish',
    description: 'Rasbora, tetra, shrimp, dll',
    icon: 'Fish',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800'
  },
  {
    id: 'hardscape',
    name: 'Hardscape',
    description: 'Rocks, driftwood, substrate',
    icon: 'Mountain',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800'
  },
  {
    id: 'equipment',
    name: 'Equipment',
    description: 'Filters, lights, CO2, tools',
    icon: 'Settings',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800'
  },
  {
    id: 'tanks',
    name: 'Aquarium Tanks',
    description: 'Rimless tanks berbagai ukuran',
    icon: 'Square',
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    description: 'Fertilizers, treatments, tools',
    icon: 'Package',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800'
  }
];

export const plantSubcategories = ['All', 'Carpet', 'Stem', 'Rosette', 'Moss', 'Fern', 'Anubias', 'Bucephalandra'];

export const products = [
  // Aquatic Plants
  {
    id: 1,
    name: 'Monte Carlo',
    category: 'plants',
    subcategory: 'Carpet',
    price: 15000,
    unit: 'cup',
    description: 'Carpet plant favorit, easy to medium difficulty. Perfect for creating lush green carpet.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Medium',
    light: 'Medium-High',
    co2: 'Recommended',
    growth: 'Medium',
    inStock: true,
    bestSeller: true
  },
  {
    id: 2,
    name: 'Rotala Rotundifolia',
    category: 'plants',
    subcategory: 'Stem',
    price: 10000,
    unit: 'batang',
    description: 'Background plant dengan warna pink-red yang stunning. Easy to grow.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Easy',
    light: 'Medium-High',
    co2: 'Optional',
    growth: 'Fast',
    inStock: true,
    bestSeller: false
  },
  {
    id: 3,
    name: 'Bucephalandra Green Wave',
    category: 'plants',
    subcategory: 'Bucephalandra',
    price: 45000,
    unit: 'rumpun',
    description: 'Rare buce dengan pattern unik. Slow growing but worth the wait.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Optional',
    growth: 'Slow',
    inStock: true,
    bestSeller: true
  },
  {
    id: 4,
    name: 'Java Moss',
    category: 'plants',
    subcategory: 'Moss',
    price: 20000,
    unit: 'porsi',
    description: 'Versatile moss untuk attachment. Hardy dan mudah grow.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Easy',
    light: 'Low-High',
    co2: 'Not Required',
    growth: 'Medium',
    inStock: true,
    bestSeller: false
  },
  {
    id: 5,
    name: 'Anubias Nana Petite',
    category: 'plants',
    subcategory: 'Anubias',
    price: 35000,
    unit: 'rumpun',
    description: 'Compact anubias untuk nano tank. Perfect pada driftwood.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Not Required',
    growth: 'Slow',
    inStock: true,
    bestSeller: false
  },
  {
    id: 6,
    name: 'Cryptocoryne Wendtii',
    category: 'plants',
    subcategory: 'Rosette',
    price: 25000,
    unit: 'pot',
    description: 'Hardy midground plant dengan berbagai color variants.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Not Required',
    growth: 'Medium',
    inStock: true,
    bestSeller: false
  },
  {
    id: 7,
    name: 'Microsorum Pteropus (Java Fern)',
    category: 'plants',
    subcategory: 'Fern',
    price: 30000,
    unit: 'rumpun',
    description: 'Classic fern untuk aquascape. Hardy dan beautiful.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Easy',
    light: 'Low-Medium',
    co2: 'Not Required',
    growth: 'Slow',
    inStock: true,
    bestSeller: false
  },
  {
    id: 8,
    name: 'Hemianthus Callitrichoides (HC Cuba)',
    category: 'plants',
    subcategory: 'Carpet',
    price: 25000,
    unit: 'cup',
    description: 'Smallest carpet plant. High-tech requirements but stunning result.',
    image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=800',
    difficulty: 'Hard',
    light: 'High',
    co2: 'Required',
    growth: 'Medium',
    inStock: true,
    bestSeller: false
  },
  // Fish & Inverts
  {
    id: 9,
    name: 'Rasbora Galaxy (Celestial Pearl Danio)',
    category: 'fish',
    price: 15000,
    unit: 'ekor',
    description: 'Stunning nano fish dengan pattern galaxy. Peaceful schooling fish.',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800',
    tankSize: '20L+',
    temperament: 'Peaceful',
    inStock: true,
    bestSeller: true
  },
  {
    id: 10,
    name: 'Neon Tetra',
    category: 'fish',
    price: 5000,
    unit: 'ekor',
    description: 'Classic community fish. Beautiful blue and red coloring.',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800',
    tankSize: '40L+',
    temperament: 'Peaceful',
    inStock: true,
    bestSeller: false
  },
  {
    id: 11,
    name: 'Amano Shrimp',
    category: 'fish',
    price: 10000,
    unit: 'ekor',
    description: 'Best algae eater. Essential untuk planted tank.',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800',
    tankSize: '10L+',
    temperament: 'Peaceful',
    inStock: true,
    bestSeller: false
  },
  {
    id: 12,
    name: 'Red Cherry Shrimp',
    category: 'fish',
    price: 8000,
    unit: 'ekor',
    description: 'Colorful dwarf shrimp. Easy to breed.',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800',
    tankSize: '10L+',
    temperament: 'Peaceful',
    inStock: true,
    bestSeller: false
  },
  {
    id: 13,
    name: 'Otocinclus',
    category: 'fish',
    price: 20000,
    unit: 'ekor',
    description: 'Small algae eater fish. Perfect untuk planted tank.',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800',
    tankSize: '40L+',
    temperament: 'Peaceful',
    inStock: true,
    bestSeller: false
  },
  {
    id: 14,
    name: 'Corydoras Pygmaeus',
    category: 'fish',
    price: 25000,
    unit: 'ekor',
    description: 'Smallest cory species. Active schooling fish.',
    image: 'https://images.unsplash.com/photo-1520302519878-3978bea09f3f?w=800',
    tankSize: '30L+',
    temperament: 'Peaceful',
    inStock: true,
    bestSeller: false
  },
  // Hardscape
  {
    id: 15,
    name: 'Dragon Stone',
    category: 'hardscape',
    price: 35000,
    unit: 'kg',
    description: 'Textured rock dengan holes. Perfect untuk Iwagumi style.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: true,
    bestSeller: true
  },
  {
    id: 16,
    name: 'Seiryu Stone',
    category: 'hardscape',
    price: 40000,
    unit: 'kg',
    description: 'Classic blue-grey stone. Iconic untuk Iwagumi.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 17,
    name: 'Ohko Stone (Dragon Lava Rock)',
    category: 'hardscape',
    price: 30000,
    unit: 'kg',
    description: 'Lightweight lava rock. Easy to arrange.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 18,
    name: 'Spider Wood (S)',
    category: 'hardscape',
    price: 50000,
    unit: 'pcs',
    description: 'Intricate branching wood. Sinks easily.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 19,
    name: 'Spider Wood (L)',
    category: 'hardscape',
    price: 150000,
    unit: 'pcs',
    description: 'Large spider wood. Statement piece untuk tank besar.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 20,
    name: 'Manzanita Driftwood (M)',
    category: 'hardscape',
    price: 200000,
    unit: 'pcs',
    description: 'Premium driftwood dengan branching unik.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 21,
    name: 'Manzanita Driftwood (XL)',
    category: 'hardscape',
    price: 500000,
    unit: 'pcs',
    description: 'Extra large manzanita. Centerpiece untuk tank besar.',
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
    inStock: false,
    bestSeller: false
  },
  // Equipment
  {
    id: 22,
    name: 'AquaNesia Rimless Tank 60P',
    category: 'equipment',
    price: 850000,
    unit: 'unit',
    description: '60x30x36cm rimless tank. Ultra-clear glass.',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 23,
    name: 'Chihiros LED WRGB II 60cm',
    category: 'equipment',
    price: 1500000,
    unit: 'unit',
    description: 'Premium LED dengan full spectrum. App controlled.',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 24,
    name: 'CO2 Kit Complete',
    category: 'equipment',
    price: 750000,
    unit: 'set',
    description: 'Complete CO2 system dengan regulator dan diffuser.',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 25,
    name: 'Eheim Classic 250',
    category: 'equipment',
    price: 1200000,
    unit: 'unit',
    description: 'Reliable canister filter. Quiet operation.',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 26,
    name: 'Aquascape Tool Set Premium',
    category: 'equipment',
    price: 350000,
    unit: 'set',
    description: 'Stainless steel tools: scissors, tweezers, spatula.',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800',
    inStock: true,
    bestSeller: false
  },
  // Tanks
  {
    id: 27,
    name: 'AquaNesia Nano Cube 30',
    category: 'tanks',
    price: 450000,
    unit: 'unit',
    description: '30x30x30cm rimless cube. Perfect untuk desktop.',
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 28,
    name: 'AquaNesia Rimless 90P',
    category: 'tanks',
    price: 1500000,
    unit: 'unit',
    description: '90x45x45cm rimless tank. Popular size.',
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 29,
    name: 'AquaNesia Rimless 120P',
    category: 'tanks',
    price: 2500000,
    unit: 'unit',
    description: '120x50x50cm rimless tank. Statement piece.',
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=800',
    inStock: true,
    bestSeller: false
  },
  // Accessories
  {
    id: 30,
    name: 'ADA Amazonia Soil 9L',
    category: 'accessories',
    price: 450000,
    unit: 'bag',
    description: 'Premium aqua soil. Rich nutrients untuk plants.',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 31,
    name: 'Tropica Specialized Nutrition 300ml',
    category: 'accessories',
    price: 185000,
    unit: 'bottle',
    description: 'Complete liquid fertilizer. All-in-one solution.',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800',
    inStock: true,
    bestSeller: false
  },
  {
    id: 32,
    name: 'Seachem Prime 500ml',
    category: 'accessories',
    price: 175000,
    unit: 'bottle',
    description: 'Water conditioner. Removes chlorine & detoxifies.',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=800',
    inStock: true,
    bestSeller: false
  }
];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

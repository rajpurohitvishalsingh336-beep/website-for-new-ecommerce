export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  subcategory: string
  tags: string[]
  rating: number
  reviewCount: number
  stock: number
  images: string[]
  features: string[]
  specifications: Record<string, string>
  trending?: boolean
  bestSeller?: boolean
  newArrival?: boolean
}

export interface Category {
  id: string
  name: string
  icon: string
  subcategories: string[]
  productCount: number
}

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    icon: 'Pencil',
    subcategories: ['Notebooks', 'Pens', 'Markers', 'Erasers', 'Staplers'],
    productCount: 24
  },
  {
    id: 'electronics',
    name: 'Electronics',
    icon: 'Smartphone',
    subcategories: ['Earphones', 'Cables', 'Chargers', 'Accessories'],
    productCount: 18
  },
  {
    id: 'books',
    name: 'Books',
    icon: 'BookOpen',
    subcategories: ['Academic', 'Fiction', 'Self-Help', 'Reference'],
    productCount: 32
  },
  {
    id: 'art-supplies',
    name: 'Art Supplies',
    icon: 'Palette',
    subcategories: ['Colors', 'Brushes', 'Canvas', 'Sketch Pads'],
    productCount: 15
  },
  {
    id: 'office',
    name: 'Office Supplies',
    icon: 'Briefcase',
    subcategories: ['Files', 'Folders', 'Clips', 'Organizers'],
    productCount: 20
  }
]

export const products: Product[] = [
  // Stationery - Notebooks
  {
    id: 'nb-001',
    name: 'Premium Spiral Notebook A4',
    description: 'High-quality 200-page spiral notebook with thick, bleed-resistant paper. Perfect for students and professionals.',
    price: 149,
    originalPrice: 199,
    category: 'stationery',
    subcategory: 'Notebooks',
    tags: ['notebook', 'spiral', 'a4', 'school', 'college', 'writing', 'notes'],
    rating: 4.8,
    reviewCount: 256,
    stock: 150,
    images: ['/products/notebook-1.jpg'],
    features: ['200 ruled pages', 'Thick 80 GSM paper', 'Durable spiral binding', 'Protective cover'],
    specifications: { 'Pages': '200', 'Size': 'A4', 'Paper': '80 GSM', 'Binding': 'Spiral' },
    trending: true,
    bestSeller: true
  },
  {
    id: 'nb-002',
    name: 'Classic Leather Journal',
    description: 'Elegant leather-bound journal with vintage appeal. Features cream-colored unlined pages for creative writing.',
    price: 349,
    originalPrice: 449,
    category: 'stationery',
    subcategory: 'Notebooks',
    tags: ['journal', 'leather', 'vintage', 'diary', 'creative', 'gift'],
    rating: 4.9,
    reviewCount: 189,
    stock: 75,
    images: ['/products/journal-1.jpg'],
    features: ['Genuine leather cover', '150 unlined pages', 'Ribbon bookmark', 'Gift-ready packaging'],
    specifications: { 'Pages': '150', 'Size': 'A5', 'Cover': 'Leather', 'Paper': 'Cream 100 GSM' },
    newArrival: true
  },
  {
    id: 'nb-003',
    name: 'Student Notebook Set (5 Pack)',
    description: 'Value pack of 5 colorful notebooks perfect for organizing different subjects.',
    price: 199,
    originalPrice: 275,
    category: 'stationery',
    subcategory: 'Notebooks',
    tags: ['notebook', 'set', 'colorful', 'school', 'students', 'cheap', 'affordable'],
    rating: 4.5,
    reviewCount: 423,
    stock: 300,
    images: ['/products/notebook-set.jpg'],
    features: ['5 different colors', '100 pages each', 'Staple binding', 'Single line ruled'],
    specifications: { 'Quantity': '5', 'Pages Each': '100', 'Size': 'A4', 'Type': 'Ruled' },
    bestSeller: true
  },

  // Stationery - Pens
  {
    id: 'pen-001',
    name: 'Gel Pen Premium Black (Pack of 10)',
    description: 'Ultra-smooth gel pens with quick-dry ink. Perfect for exams and everyday writing.',
    price: 129,
    originalPrice: 169,
    category: 'stationery',
    subcategory: 'Pens',
    tags: ['pen', 'gel', 'black', 'writing', 'exam', 'smooth', 'best'],
    rating: 4.7,
    reviewCount: 892,
    stock: 500,
    images: ['/products/gel-pen.jpg'],
    features: ['Quick-dry ink', 'Comfortable grip', 'Consistent flow', 'Waterproof ink'],
    specifications: { 'Quantity': '10', 'Ink': 'Gel', 'Color': 'Black', 'Tip': '0.5mm' },
    trending: true,
    bestSeller: true
  },
  {
    id: 'pen-002',
    name: 'Multicolor Ball Pen Set',
    description: 'Fun set of 12 vibrant colored ball pens for creative note-taking and artwork.',
    price: 149,
    category: 'stationery',
    subcategory: 'Pens',
    tags: ['pen', 'ball', 'color', 'multicolor', 'creative', 'art', 'fun'],
    rating: 4.4,
    reviewCount: 312,
    stock: 200,
    images: ['/products/color-pens.jpg'],
    features: ['12 vibrant colors', 'Smooth writing', 'Long-lasting ink', 'Ergonomic design'],
    specifications: { 'Quantity': '12', 'Ink': 'Oil-based', 'Colors': '12', 'Tip': '0.7mm' },
    newArrival: true
  },
  {
    id: 'pen-003',
    name: 'Executive Fountain Pen',
    description: 'Premium fountain pen with elegant design. Perfect gift for professionals.',
    price: 599,
    originalPrice: 799,
    category: 'stationery',
    subcategory: 'Pens',
    tags: ['pen', 'fountain', 'executive', 'gift', 'premium', 'professional'],
    rating: 4.9,
    reviewCount: 156,
    stock: 50,
    images: ['/products/fountain-pen.jpg'],
    features: ['Stainless steel nib', 'Refillable cartridge', 'Premium gift box', 'Smooth ink flow'],
    specifications: { 'Material': 'Metal', 'Nib': 'Medium', 'Ink': 'Cartridge', 'Weight': '28g' }
  },

  // Stationery - Markers
  {
    id: 'mrk-001',
    name: 'Highlighter Set Neon (6 Colors)',
    description: 'Bright neon highlighters for effective studying and marking important text.',
    price: 99,
    originalPrice: 129,
    category: 'stationery',
    subcategory: 'Markers',
    tags: ['highlighter', 'neon', 'study', 'marker', 'bright', 'exam'],
    rating: 4.6,
    reviewCount: 567,
    stock: 400,
    images: ['/products/highlighters.jpg'],
    features: ['6 neon colors', 'Chisel tip', 'Quick-dry', 'Smudge-resistant'],
    specifications: { 'Quantity': '6', 'Type': 'Highlighter', 'Tip': 'Chisel', 'Colors': 'Neon' },
    bestSeller: true
  },
  {
    id: 'mrk-002',
    name: 'Permanent Markers Black (Pack of 5)',
    description: 'Industrial-grade permanent markers for all surfaces.',
    price: 149,
    category: 'stationery',
    subcategory: 'Markers',
    tags: ['marker', 'permanent', 'black', 'industrial', 'waterproof'],
    rating: 4.5,
    reviewCount: 234,
    stock: 180,
    images: ['/products/permanent-markers.jpg'],
    features: ['Waterproof ink', 'All surface', 'Quick-dry', 'Bullet tip'],
    specifications: { 'Quantity': '5', 'Type': 'Permanent', 'Color': 'Black', 'Tip': 'Bullet' }
  },

  // Electronics
  {
    id: 'elec-001',
    name: 'Wireless Earbuds Pro',
    description: 'Premium wireless earbuds with active noise cancellation and 24-hour battery life.',
    price: 1499,
    originalPrice: 1999,
    category: 'electronics',
    subcategory: 'Earphones',
    tags: ['earbuds', 'wireless', 'bluetooth', 'music', 'anc', 'premium'],
    rating: 4.8,
    reviewCount: 1234,
    stock: 100,
    images: ['/products/earbuds.jpg'],
    features: ['Active Noise Cancellation', '24hr battery', 'Touch controls', 'IPX5 waterproof'],
    specifications: { 'Battery': '24 hours', 'Connectivity': 'Bluetooth 5.2', 'Driver': '10mm', 'Weight': '4.5g each' },
    trending: true,
    bestSeller: true
  },
  {
    id: 'elec-002',
    name: 'USB-C Fast Charging Cable 2m',
    description: 'Durable braided USB-C cable with fast charging support up to 100W.',
    price: 299,
    originalPrice: 399,
    category: 'electronics',
    subcategory: 'Cables',
    tags: ['cable', 'usb-c', 'charging', 'fast', 'durable', 'braided'],
    rating: 4.6,
    reviewCount: 789,
    stock: 250,
    images: ['/products/usb-cable.jpg'],
    features: ['100W fast charging', 'Braided nylon', '2m length', '480Mbps transfer'],
    specifications: { 'Length': '2m', 'Power': '100W', 'Material': 'Braided Nylon', 'Type': 'USB-C to USB-C' },
    bestSeller: true
  },
  {
    id: 'elec-003',
    name: '20W USB-C Wall Charger',
    description: 'Compact and powerful USB-C charger with intelligent charging technology.',
    price: 599,
    originalPrice: 799,
    category: 'electronics',
    subcategory: 'Chargers',
    tags: ['charger', 'usb-c', 'fast', 'wall', 'compact', '20w'],
    rating: 4.7,
    reviewCount: 456,
    stock: 150,
    images: ['/products/charger.jpg'],
    features: ['20W output', 'Smart IC protection', 'Compact design', 'Universal compatibility'],
    specifications: { 'Output': '20W', 'Input': '100-240V', 'Type': 'USB-C', 'Safety': 'CE/FCC certified' },
    newArrival: true
  },
  {
    id: 'elec-004',
    name: 'Phone Stand Adjustable',
    description: 'Fully adjustable aluminum phone/tablet stand for desk and bedside use.',
    price: 349,
    category: 'electronics',
    subcategory: 'Accessories',
    tags: ['stand', 'phone', 'tablet', 'desk', 'adjustable', 'aluminum'],
    rating: 4.5,
    reviewCount: 321,
    stock: 120,
    images: ['/products/phone-stand.jpg'],
    features: ['270° adjustable', 'Aluminum build', 'Anti-slip base', 'Foldable design'],
    specifications: { 'Material': 'Aluminum', 'Compatibility': '4-12 inch devices', 'Weight': '180g', 'Color': 'Space Gray' }
  },

  // Books
  {
    id: 'book-001',
    name: 'Complete Mathematics Guide Class 10',
    description: 'Comprehensive mathematics textbook with solved examples and practice problems.',
    price: 449,
    originalPrice: 599,
    category: 'books',
    subcategory: 'Academic',
    tags: ['book', 'mathematics', 'class 10', 'cbse', 'guide', 'exam'],
    rating: 4.8,
    reviewCount: 1567,
    stock: 200,
    images: ['/products/math-book.jpg'],
    features: ['Chapter-wise solutions', 'Practice questions', 'Previous year papers', 'Formula sheet'],
    specifications: { 'Pages': '650', 'Edition': '2024', 'Board': 'CBSE', 'Language': 'English' },
    bestSeller: true
  },
  {
    id: 'book-002',
    name: 'The Psychology of Success',
    description: 'Bestselling self-help book on achieving personal and professional success.',
    price: 299,
    originalPrice: 399,
    category: 'books',
    subcategory: 'Self-Help',
    tags: ['book', 'self-help', 'success', 'motivation', 'psychology', 'bestseller'],
    rating: 4.7,
    reviewCount: 2341,
    stock: 175,
    images: ['/products/self-help-book.jpg'],
    features: ['Practical exercises', 'Real-life examples', 'Action plans', 'Motivational quotes'],
    specifications: { 'Pages': '320', 'Author': 'Dr. James Wilson', 'Format': 'Paperback', 'Language': 'English' },
    trending: true
  },
  {
    id: 'book-003',
    name: 'Oxford English Dictionary Pocket',
    description: 'Compact pocket dictionary with over 50,000 words and definitions.',
    price: 249,
    category: 'books',
    subcategory: 'Reference',
    tags: ['dictionary', 'english', 'oxford', 'reference', 'pocket', 'compact'],
    rating: 4.6,
    reviewCount: 890,
    stock: 300,
    images: ['/products/dictionary.jpg'],
    features: ['50,000+ words', 'Pronunciation guide', 'Example sentences', 'Compact size'],
    specifications: { 'Words': '50,000+', 'Edition': 'Latest', 'Size': 'Pocket', 'Publisher': 'Oxford' }
  },

  // Art Supplies
  {
    id: 'art-001',
    name: 'Professional Watercolor Set 24 Colors',
    description: 'Artist-grade watercolor palette with vibrant, lightfast pigments.',
    price: 799,
    originalPrice: 999,
    category: 'art-supplies',
    subcategory: 'Colors',
    tags: ['watercolor', 'art', 'paint', 'professional', 'artist', 'colors'],
    rating: 4.9,
    reviewCount: 456,
    stock: 80,
    images: ['/products/watercolors.jpg'],
    features: ['24 vibrant colors', 'Lightfast pigments', 'Portable palette', 'Refillable pans'],
    specifications: { 'Colors': '24', 'Type': 'Semi-moist', 'Grade': 'Artist', 'Includes': 'Brush' },
    trending: true
  },
  {
    id: 'art-002',
    name: 'Sketch Pad A3 Heavy Weight',
    description: 'Premium sketch pad with heavy-weight paper suitable for all dry media.',
    price: 349,
    category: 'art-supplies',
    subcategory: 'Sketch Pads',
    tags: ['sketch', 'pad', 'drawing', 'art', 'a3', 'heavy'],
    rating: 4.7,
    reviewCount: 234,
    stock: 150,
    images: ['/products/sketch-pad.jpg'],
    features: ['50 sheets', '180 GSM paper', 'Spiral bound', 'Micro-perforated'],
    specifications: { 'Sheets': '50', 'Size': 'A3', 'Weight': '180 GSM', 'Binding': 'Spiral' },
    newArrival: true
  },
  {
    id: 'art-003',
    name: 'Premium Brush Set 12 Pieces',
    description: 'Professional brush set for acrylic, oil, and watercolor painting.',
    price: 449,
    originalPrice: 599,
    category: 'art-supplies',
    subcategory: 'Brushes',
    tags: ['brush', 'art', 'painting', 'professional', 'set', 'premium'],
    rating: 4.6,
    reviewCount: 189,
    stock: 100,
    images: ['/products/brushes.jpg'],
    features: ['12 different sizes', 'Natural & synthetic blend', 'Wooden handles', 'Canvas roll case'],
    specifications: { 'Quantity': '12', 'Material': 'Natural/Synthetic', 'Handle': 'Wood', 'Types': 'Round, Flat, Fan' }
  },

  // Office Supplies
  {
    id: 'off-001',
    name: 'Document File Folder Set (10 Pack)',
    description: 'Durable plastic file folders in assorted colors for organized document storage.',
    price: 199,
    originalPrice: 249,
    category: 'office',
    subcategory: 'Folders',
    tags: ['folder', 'file', 'office', 'document', 'organizer', 'plastic'],
    rating: 4.4,
    reviewCount: 567,
    stock: 250,
    images: ['/products/folders.jpg'],
    features: ['10 assorted colors', 'Durable plastic', 'Label pocket', 'Expandable design'],
    specifications: { 'Quantity': '10', 'Material': 'PP Plastic', 'Size': 'A4/Letter', 'Capacity': '50 sheets each' },
    bestSeller: true
  },
  {
    id: 'off-002',
    name: 'Desktop Organizer All-in-One',
    description: 'Multi-functional desk organizer with compartments for stationery and accessories.',
    price: 449,
    originalPrice: 599,
    category: 'office',
    subcategory: 'Organizers',
    tags: ['organizer', 'desk', 'office', 'storage', 'stationery', 'holder'],
    rating: 4.7,
    reviewCount: 345,
    stock: 100,
    images: ['/products/desk-organizer.jpg'],
    features: ['Multiple compartments', 'Phone stand slot', 'Pen holder', 'Modern design'],
    specifications: { 'Material': 'ABS Plastic', 'Compartments': '8', 'Color': 'Black/White', 'Size': '25x15x12 cm' },
    newArrival: true
  },
  {
    id: 'off-003',
    name: 'Heavy Duty Stapler',
    description: 'Professional stapler capable of stapling up to 100 sheets at once.',
    price: 349,
    category: 'office',
    subcategory: 'Staplers',
    tags: ['stapler', 'heavy duty', 'office', 'professional', '100 sheets'],
    rating: 4.5,
    reviewCount: 234,
    stock: 80,
    images: ['/products/stapler.jpg'],
    features: ['100 sheet capacity', 'Ergonomic handle', 'Low stapling force', 'Includes staples'],
    specifications: { 'Capacity': '100 sheets', 'Staple Size': '23/6-23/13', 'Material': 'Metal', 'Color': 'Black' }
  },
  {
    id: 'off-004',
    name: 'Binder Clips Assorted (50 Pack)',
    description: 'Sturdy metal binder clips in various sizes for secure document binding.',
    price: 99,
    category: 'office',
    subcategory: 'Clips',
    tags: ['clips', 'binder', 'office', 'metal', 'assorted', 'document'],
    rating: 4.3,
    reviewCount: 456,
    stock: 400,
    images: ['/products/binder-clips.jpg'],
    features: ['3 sizes included', 'Rust-resistant', 'Strong grip', 'Reusable'],
    specifications: { 'Quantity': '50', 'Sizes': 'Small/Medium/Large', 'Material': 'Steel', 'Color': 'Black' }
  }
]

// Helper functions
export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category)
}

export function getTrendingProducts(): Product[] {
  return products.filter(p => p.trending)
}

export function getBestSellers(): Product[] {
  return products.filter(p => p.bestSeller)
}

export function getNewArrivals(): Product[] {
  return products.filter(p => p.newArrival)
}

export function searchProducts(query: string): Product[] {
  const searchTerms = query.toLowerCase().split(' ')
  return products.filter(product => {
    const searchableText = [
      product.name,
      product.description,
      product.category,
      product.subcategory,
      ...product.tags
    ].join(' ').toLowerCase()
    
    return searchTerms.some(term => searchableText.includes(term))
  })
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = getProductById(productId)
  if (!product) return []
  
  return products
    .filter(p => p.id !== productId && (p.category === product.category || p.tags.some(t => product.tags.includes(t))))
    .slice(0, limit)
}

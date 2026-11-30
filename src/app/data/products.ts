export interface Product {
  slug: string;
  image: string;
  title: string;
  subtext: string;
  price: string;
  priceRiel: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  light: string;
  water: string;
  petFriendly: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'monstera-deliciosa',
    image:
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Monstera Deliciosa',
    subtext: 'Low Maintenance',
    price: '$45.00',
    priceRiel: '៛184,500',
    badge: 'Popular',
    badgeColor: 'bg-white/90 text-stone-900',
    description:
      'Known for its iconic split leaves, the Monstera Deliciosa brings a lush tropical statement to any bright indoor space.',
    light: 'Bright, indirect light',
    water: 'Every 1–2 weeks',
    petFriendly: false,
  },
  {
    slug: 'snake-plant-laurentii',
    image:
      'https://images.unsplash.com/photo-1593482892540-73c9199d8949?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Snake Plant Laurentii',
    subtext: 'Air Purifying',
    price: '$32.00',
    priceRiel: '៛131,200',
    description:
      'Architectural upright leaves with golden edges make this resilient plant ideal for bedrooms, offices, and beginners.',
    light: 'Low to bright indirect light',
    water: 'Every 2–3 weeks',
    petFriendly: false,
  },
  {
    slug: 'zz-plant',
    image:
      'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'ZZ Plant',
    subtext: 'Low Light Tolerant',
    price: '$38.00',
    priceRiel: '៛155,800',
    description:
      'Glossy, deep-green foliage that thrives on neglect and tolerates low-light corners with ease.',
    light: 'Low to medium indirect light',
    water: 'Every 2–3 weeks',
    petFriendly: false,
  },
  {
    slug: 'fiddle-leaf-fig',
    image:
      'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=800',
    title: 'Fiddle Leaf Fig',
    subtext: 'Bright Light',
    price: '$65.00',
    priceRiel: '៛266,500',
    badge: 'New',
    badgeColor: 'bg-green-100/90 text-green-800',
    description:
      'A sculptural centerpiece featuring broad, violin-shaped leaves that thrive in sunny living rooms.',
    light: 'Bright, filtered light',
    water: 'Weekly when top soil dries',
    petFriendly: false,
  },
  {
    slug: 'spider-plant',
    image:
      'https://images.unsplash.com/photo-1723471719246-d8fa048f0ee0?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Spider Plant',
    subtext: 'Pet Friendly',
    price: '$18.00',
    priceRiel: '៛73,800',
    description:
      'Cascading variegated ribbons that adapt to almost any room and are completely safe around curious pets.',
    light: 'Medium to bright indirect light',
    water: 'Weekly',
    petFriendly: true,
  },
  {
    slug: 'calathea',
    image:
      'https://images.unsplash.com/photo-1617181662114-129ff735b95a?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Calathea',
    subtext: 'Beautiful Foliage',
    price: '$35.00',
    priceRiel: '៛143,500',
    badge: 'Limited',
    badgeColor: 'bg-purple-100/90 text-purple-900',
    description:
      'Intricately patterned leaves that gently fold upward at dusk and open again with the morning sun.',
    light: 'Medium indirect light',
    water: 'Keep soil lightly moist',
    petFriendly: true,
  },
  {
    slug: 'heartleaf-philodendron',
    image:
      'https://images.unsplash.com/photo-1602573852058-ef7c665fcd92?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Heartleaf Philodendron',
    subtext: 'Easy to Grow',
    price: '$28.00',
    priceRiel: '៛114,800',
    description:
      'Trailing heart-shaped leaves that look effortless on shelves, bookcases, or hanging planters.',
    light: 'Low to bright indirect light',
    water: 'Every 1–2 weeks',
    petFriendly: false,
  },
  {
    slug: 'string-of-pearls',
    image:
      'https://images.unsplash.com/photo-1536846826492-c51b3984bc96?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'String of Pearls',
    subtext: 'Succulent Vine',
    price: '$24.00',
    priceRiel: '៛98,400',
    description:
      'Delicate trailing stems dotted with bead-like succulent leaves, perfect for bright windowsills.',
    light: 'Bright light',
    water: 'Every 2 weeks',
    petFriendly: false,
  },
  {
    slug: 'bird-of-paradise',
    image:
      'https://images.unsplash.com/photo-1698659036245-35d318caeea5?q=80&w=1065&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Bird of Paradise',
    subtext: 'Tropical Vibe',
    price: '$85.00',
    priceRiel: '៛348,500',
    badge: 'Large',
    badgeColor: 'bg-blue-100/90 text-blue-900',
    description:
      'Tall, banana-like leaves that add instant architectural drama and resort energy to bright spaces.',
    light: 'Bright, direct to indirect light',
    water: 'Weekly',
    petFriendly: false,
  },
  {
    slug: 'boston-fern',
    image:
      'https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Boston Fern',
    subtext: 'Lush & Green',
    price: '$30.00',
    priceRiel: '៛123,000',
    description:
      'Feathery, arching fronds that love humid bathrooms, bright kitchens, and shaded patios.',
    light: 'Indirect light',
    water: 'Keep soil evenly moist',
    petFriendly: true,
  },
  {
    slug: 'english-ivy',
    image:
      'https://images.unsplash.com/photo-1657401923955-efe43f7d1196?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'English Ivy',
    subtext: 'Classic Climber',
    price: '$20.00',
    priceRiel: '៛82,000',
    description:
      'A timeless trailing vine with lobed evergreen foliage that frames mantels and high shelves.',
    light: 'Medium to bright indirect light',
    water: 'Weekly',
    petFriendly: false,
  },
  {
    slug: 'jade-plant',
    image:
      'https://images.unsplash.com/photo-1621552330975-f5f9c85dc9c9?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Jade Plant',
    subtext: 'Symbol of Luck',
    price: '$26.00',
    priceRiel: '៛106,600',
    badge: 'Popular',
    badgeColor: 'bg-white/90 text-stone-900',
    description:
      'A hardy, tree-like succulent with plump, glossy leaves that thrives on sunny desks and windowsills.',
    light: 'Bright light',
    water: 'Every 2–3 weeks',
    petFriendly: false,
  },
];

import { Product } from './types';

export const products: Product[] = [
  {
    id: 'khajur-dryfruit',
    name: 'Khajur Dryfruit Barafi',
    description: 'A naturally rich and delicious sweet made with premium dates (khajur) and a generous blend of dry fruits. Soft, chewy, and naturally sweet.',
    prices: [
      { weight: '1kg', amount: 800 },
      { weight: '500g', amount: 400 },
      { weight: '250g', amount: 200 }
    ],
    category: 'Dry Fruit Specials',
    highlights: ['Premium dates & dry fruits', 'Naturally rich flavor', 'No-compromise taste', 'Perfect for gifting'],
    images: [
      '/images/khajur-dryfruit-barfi.jpeg'
    ]
  },
  {
    id: 'anjir-dryfruit',
    name: 'Anjir Dryfruit Barafi',
    description: 'A luxurious combination of figs (anjir) and premium dry fruits, crafted into a soft and flavorful barafi. Rich texture and natural sweetness.',
    prices: [
      { weight: '1kg', amount: 1100 },
      { weight: '500g', amount: 550 },
      { weight: '250g', amount: 275 }
    ],
    category: 'Dry Fruit Specials',
    highlights: ['Premium anjir & dry fruits', 'Rich, fruity flavor', 'Soft and indulgent texture', 'Ideal for festive gifting'],
    images: [
      '/images/anjeer-dryfruit.jpg'
    ]
  },
  {
    id: 'dark-chocolate-exotica',
    name: 'Dark Chocolate Exotica',
    description: 'A modern indulgence combining the richness of dark chocolate with an exotic dry-fruit-inspired taste. Perfect for chocolate lovers.',
    prices: [
      { weight: '1kg', amount: 900 },
      { weight: '500g', amount: 450 },
      { weight: '250g', amount: 225 }
    ],
    category: 'Chocolate Specials',
    highlights: ['Rich dark chocolate flavor', 'Premium ingredients', 'Modern Indian sweet experience', 'Great for gifting'],
    images: [
      '/images/dark-chocolate.png'
    ]
  },
  {
    id: 'white-chocolate-exotica',
    name: 'White Chocolate Exotica',
    description: 'Smooth, creamy, and indulgent, combining the luxurious taste of white chocolate with a premium Indian sweet experience.',
    prices: [
      { weight: '1kg', amount: 900 },
      { weight: '500g', amount: 450 },
      { weight: '250g', amount: 225 }
    ],
    category: 'Chocolate Specials',
    highlights: ['Creamy white chocolate', 'Rich & smooth texture', 'Elegant presentation', 'Perfect for celebrations'],
    images: [
      '/images/white-chocolate-exotica.jpeg'
    ]
  },
  {
    id: 'pista-laddu',
    name: 'Pista Laddu',
    description: 'A classic Indian favorite crafted with the rich flavor of pistachios. Soft, aromatic, and satisfying.',
    prices: [
      { weight: '1kg', amount: 1150 },
      { weight: '500g', amount: 575 },
      { weight: '250g', amount: 288 }
    ],
    category: 'Traditional Mithai',
    highlights: ['Premium pistachio flavor', 'Traditional Indian taste', 'Rich and aromatic', 'Perfect for festivals'],
    images: [
      '/images/kaju-pista-laddu.jpg'
    ]
  },
  {
    id: 'kaju-katali',
    name: 'Kaju Katali',
    description: 'A timeless Indian delicacy made with premium cashews, offering a smooth, delicate texture and rich nutty flavor.',
    prices: [
      { weight: '1kg', amount: 850 },
      { weight: '500g', amount: 425 },
      { weight: '250g', amount: 213 }
    ],
    category: 'Traditional Mithai',
    highlights: ['Premium cashews', 'Smooth & delicate texture', 'Classic Indian sweet', 'Ideal for premium gifting'],
    images: [
      '/images/kaju-katli.jpg'
    ]
  }
];

export const whyChooseUs = [
  {
    title: 'Premium Ingredients',
    description: 'We focus on quality ingredients to create sweets that taste as good as they look.'
  },
  {
    title: 'Handcrafted Quality',
    description: 'Every sweet is prepared with care and attention to texture, flavor, and presentation.'
  },
  {
    title: 'Traditional Meets Modern',
    description: 'Our collection combines timeless Indian mithai with contemporary chocolate creations.'
  },
  {
    title: 'Perfect for Gifting',
    description: 'Beautifully presented sweets for festivals, weddings, corporate gifting, and special occasions.'
  }
];

export interface ProductPrice {
  weight: string;
  amount: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  prices: ProductPrice[];
  category: string;
  images: string[];
  highlights: string[];
}

export type Category = 'All Sweets' | 'Dry Fruit Specials' | 'Chocolate Specials' | 'Traditional Mithai';

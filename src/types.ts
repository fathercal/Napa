export type ProductCategory = 'wine' | 'cigar' | 'accessories' | 'gifts';

export type WineVariety =
  | 'Cabernet Sauvignon'
  | 'Pinot Noir'
  | 'Chardonnay'
  | 'Red Blend'
  | 'Sauvignon Blanc'
  | 'Sparkling & Champagne';

export type CigarOrigin = 'Dominican Republic' | 'Nicaragua' | 'Cuba' | 'Honduras';
export type CigarStrength = 'Mild' | 'Medium' | 'Medium-Full' | 'Full';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subcategory?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  image: string;
  description: string;
  inStock: boolean;
  featured?: boolean;
  
  // Wine Specific
  vintage?: string;
  appellation?: string;
  varietal?: WineVariety;
  tastingNotes?: string[];
  foodPairings?: string[];
  criticScore?: string;
  alcoholVol?: string;

  // Cigar Specific
  brand?: string;
  origin?: CigarOrigin;
  strength?: CigarStrength;
  ringGauge?: number;
  length?: string;
  wrapper?: string;
  flavorNotes?: string[];
  smokeTime?: string;

  // Accessory / Gift Specific
  material?: string;
  capacity?: string;
  includedItems?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  giftWrap?: boolean;
  engravingText?: string;
}

export interface FilterState {
  category: 'all' | ProductCategory;
  search: string;
  wineVariety: string;
  wineVintage: string;
  cigarBrand: string;
  cigarStrength: string;
  cigarOrigin: string;
  minPrice: number;
  maxPrice: number;
  minRating: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
  productName?: string;
}

export interface AIRecommendation {
  recommendationTitle: string;
  summary: string;
  recommendations: Array<{
    name: string;
    type: string;
    price: string;
    notes: string;
    pairingAdvice: string;
    rating: string;
  }>;
  expertTip: string;
}

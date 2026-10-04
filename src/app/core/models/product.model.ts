export type ProductCategory =
  | 'All'
  | 'Electronics'
  | 'Fashion'
  | 'Home & Living'
  | 'Wellness & Outdoor';

export type ProductSortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'popularity';

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: ProductCategory;
  imageUrl: string;
  stock: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  tags: string[];
  features: string[];
  reviews: ProductReview[];
}

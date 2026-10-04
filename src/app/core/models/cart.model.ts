import { Product } from './product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface PromoCode {
  code: string;
  discountPercent: number; // e.g. 20 for 20% off
  discountAmount?: number; // e.g. $10 flat off
  minSpend: number;
  description: string;
}

export interface CartCalculation {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
}

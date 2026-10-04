import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/store';
import { Product } from '../../../core/models/product.model';
import { CartItem, PromoCode } from '../../../core/models/cart.model';

export const fromProductCard = events('Product Card', {
  addToCart: props<{ product: Product; quantity?: number }>(),
});

export const fromProductDetailsPage = events('Product Details Page', {
  addToCart: props<{ product: Product; quantity: number }>(),
});

export const fromCartDrawer = events('Cart Drawer', {
  incrementQuantity: props<{ productId: string }>(),
  decrementQuantity: props<{ productId: string }>(),
  removeItem: props<{ productId: string }>(),
  clearCart: emptyProps(),
  applyPromoCode: props<{ code: string }>(),
  removePromoCode: emptyProps(),
});

export const fromCartStorage = events('Cart Storage', {
  loaded: props<{ items: CartItem[] }>(),
});

export const fromPromoValidation = events('Promo Validation', {
  promoApplied: props<{ promo: PromoCode }>(),
  promoRejected: props<{ message: string }>(),
});

export const fromCheckout = events('Checkout Flow', {
  orderCompleted: emptyProps(),
});

import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { CartItem, PromoCode } from '../../../core/models/cart.model';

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

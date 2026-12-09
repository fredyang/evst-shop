import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { CartItem, PromoCode } from '../../../core/models/cart.model';

export const fromCartDrawer = events('Cart Drawer', {
  quantityIncremented: props<{ productId: string }>(),
  quantityDecremented: props<{ productId: string }>(),
  itemRemoved: props<{ productId: string }>(),
  cleared: emptyProps(),
  promoCodeSubmitted: props<{ code: string }>(),
  promoCodeRemoved: emptyProps(),
  closed: emptyProps(),
});

export const fromCartStorage = events('Cart Storage', {
  loaded: props<{ items: CartItem[] }>(),
});

export const fromPromoValidation = events('Promo Validation', {
  promoApplied: props<{ promo: PromoCode }>(),
  promoRejected: props<{ message: string }>(),
});

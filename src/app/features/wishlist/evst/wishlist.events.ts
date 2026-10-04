import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/store';
import { Product } from '../../../core/models/product.model';

export const fromWishlist = events('Wishlist', {
  toggleItem: props<{ product: Product }>(),
  removeItem: props<{ productId: string }>(),
  moveToCart: props<{ product: Product }>(),
  clear: emptyProps(),
});

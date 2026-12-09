import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { Product } from '../../../core/models/product.model';

export const fromWishlistDrawer = events('Wishlist Drawer', {
  itemRemoved: props<{ productId: string }>(),
  itemMovedToCart: props<{ product: Product; quantity: number }>(),
  cleared: emptyProps(),
  closed: emptyProps(),
});

export const fromWishlistStorage = events('Wishlist Storage', {
  loaded: props<{ items: Product[] }>(),
});

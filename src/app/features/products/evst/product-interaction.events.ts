import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { Product } from '../../../core/models/product.model';

/** Facts originating in the product-card and product-detail-modal UI boundaries. */
export const fromProductCard = events('Product Card', {
  addedToCart: props<{ product: Product; quantity: number }>(),
  wishlistToggled: props<{ product: Product }>(),
  detailsRequested: props<{ id: string }>(),
});

export const fromProductDetailsModal = events('Product Details Modal', {
  addedToCart: props<{ product: Product; quantity: number }>(),
  wishlistToggled: props<{ product: Product }>(),
  dismissed: emptyProps(),
});

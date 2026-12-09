import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { ProductCategory } from '../../../core/models/product.model';

export const fromNavbar = events('Navbar', {
  cartDrawerOpened: emptyProps(),
  wishlistDrawerOpened: emptyProps(),
  categorySelected: props<{ category: ProductCategory }>(),
  searchQueryChanged: props<{ query: string }>(),
  searchCleared: emptyProps(),
  homeSelected: emptyProps(),
});

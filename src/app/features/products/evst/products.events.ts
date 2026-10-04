import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/store';
import { Product, ProductCategory, ProductSortOption } from '../../../core/models/product.model';

export const fromProductsPage = events('Products Page', {
  enter: emptyProps(),
  categorySelected: props<{ category: ProductCategory }>(),
  sortOptionChanged: props<{ sortOption: ProductSortOption }>(),
  searchQueryChanged: props<{ query: string }>(),
  priceRangeChanged: props<{ maxPrice: number }>(),
  badgeFilterToggled: props<{ filter: 'all' | 'sale' | 'new' | 'inStock' }>(),
});

export const fromProductsApi = events('Products API', {
  loadedSuccess: props<{ products: Product[] }>(),
  loadedFailure: props<{ errorMsg: string }>(),
});

export const fromProductDetails = events('Product Details', {
  selectProduct: props<{ id: string }>(),
  clearSelectedProduct: emptyProps(),
});

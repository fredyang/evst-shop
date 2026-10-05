import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/store';
import { Product, ProductCategory, ProductSortOption } from '../../../core/models/product.model';

export const fromCatalogPage = events('Catalog Page', {
  entered: emptyProps(),
  loadRetried: emptyProps(),
  filtersReset: emptyProps(),
});

export const fromProductFilter = events('Product Filter', {
  sortOptionSelected: props<{ sortOption: ProductSortOption }>(),
  priceRangeChanged: props<{ maxPrice: number }>(),
  badgeFilterSelected: props<{ filter: 'all' | 'sale' | 'new' | 'inStock' }>(),
});

export const fromProductsApi = events('Products API', {
  loadedSuccess: props<{ products: Product[] }>(),
  loadedFailure: props<{ errorMsg: string }>(),
});

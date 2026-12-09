import { inject } from '@angular/core';
import { evst, view } from '@evst/ngrx-store';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Product, ProductCategory, ProductSortOption } from '../../../core/models/product.model';
import { ProductsDataService } from '../../../core/services/products-data.service';
import { fromCatalogPage, fromProductFilter, fromProductsApi } from './products.events';
import { fromProductCard, fromProductDetailsModal } from './product-interaction.events';
import { fromNavbar } from '../../../core/components/navbar/navbar.events';

interface ProductsState {
  items: Product[];
  loading: boolean;
  error: string | null;
  selectedId: string | null;
  selectedCategory: ProductCategory;
  sortOption: ProductSortOption;
  searchQuery: string;
  maxPrice: number;
  badgeFilter: 'all' | 'sale' | 'new' | 'inStock';
}

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: null,
  selectedId: null,
  selectedCategory: 'All',
  sortOption: 'featured',
  searchQuery: '',
  maxPrice: 300,
  badgeFilter: 'all',
};

export const productsState = evst('products', initialState)
  .view(
    ({ items, selectedId, selectedCategory, sortOption, searchQuery, maxPrice, badgeFilter }) => ({
      selectedProduct: view(items, selectedId, (all, id) =>
        id ? (all.find((p) => p.id === id) ?? null) : null,
      ),

      filteredProducts: view(
        items,
        selectedCategory,
        sortOption,
        searchQuery,
        maxPrice,
        badgeFilter,
        (all, category, sort, query, maxP, badge) => {
          let result = [...all];

          // 1. Filter Category
          if (category !== 'All') {
            result = result.filter((p) => p.category === category);
          }

          // 2. Filter Search Query
          if (query.trim()) {
            const q = query.toLowerCase().trim();
            result = result.filter(
              (p) =>
                p.name.toLowerCase().includes(q) ||
                p.tagline.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.tags.some((t) => t.toLowerCase().includes(q)),
            );
          }

          // 3. Filter Price
          result = result.filter((p) => p.price <= maxP);

          // 4. Filter Badges
          if (badge === 'sale') {
            result = result.filter((p) => p.originalPrice && p.originalPrice > p.price);
          } else if (badge === 'new') {
            result = result.filter((p) => p.isNew);
          } else if (badge === 'inStock') {
            result = result.filter((p) => p.stock > 0);
          }

          // 5. Sort
          switch (sort) {
            case 'price-asc':
              result.sort((a, b) => a.price - b.price);
              break;
            case 'price-desc':
              result.sort((a, b) => b.price - a.price);
              break;
            case 'rating':
              result.sort((a, b) => b.rating - a.rating);
              break;
            case 'popularity':
              result.sort((a, b) => b.reviewCount - a.reviewCount);
              break;
            case 'featured':
            default:
              // keep standard curated order
              break;
          }

          return result;
        },
      ),
    }),
  )
  .state((on) => ({
    beginProductsLoading: on(fromCatalogPage.entered, fromCatalogPage.loadRetried, (current) => ({
      ...current,
      loading: current.items.length === 0,
      error: null,
    })),
    storeLoadedProducts: on(fromProductsApi.loadedSuccess, (current, { products }) => ({
      ...current,
      items: products,
      loading: false,
      error: null,
    })),
    recordProductsLoadFailure: on(fromProductsApi.loadedFailure, (current, { errorMsg }) => ({
      ...current,
      loading: false,
      error: errorMsg,
    })),
    selectCategory: on(fromNavbar.categorySelected, (current, { category }) => ({
      ...current,
      selectedCategory: category,
    })),
    selectSortOption: on(fromProductFilter.sortOptionSelected, (current, { sortOption }) => ({
      ...current,
      sortOption,
    })),
    updateSearchQuery: on(fromNavbar.searchQueryChanged, (current, { query }) => ({
      ...current,
      searchQuery: query,
    })),
    clearSearchQuery: on(fromNavbar.searchCleared, (current) => ({ ...current, searchQuery: '' })),
    updatePriceRange: on(fromProductFilter.priceRangeChanged, (current, { maxPrice }) => ({
      ...current,
      maxPrice,
    })),
    selectBadgeFilter: on(fromProductFilter.badgeFilterSelected, (current, { filter }) => ({
      ...current,
      badgeFilter: filter,
    })),
    selectProductDetails: on(fromProductCard.detailsRequested, (current, { id }) => ({
      ...current,
      selectedId: id,
    })),
    dismissProductDetails: on(fromProductDetailsModal.dismissed, (current) => ({
      ...current,
      selectedId: null,
    })),
    resetFilters: on(fromCatalogPage.filtersReset, fromNavbar.homeSelected, (current) => ({
      ...current,
      selectedCategory: 'All',
      searchQuery: '',
      maxPrice: 300,
      badgeFilter: 'all',
    })),
  }))
  .task((on) => ({
    loadProducts: on(
      fromCatalogPage.entered,
      fromCatalogPage.loadRetried,
      (pipe, service = inject(ProductsDataService)) =>
        pipe(
          switchMap(() =>
            service.getProducts().pipe(
              map((products) => fromProductsApi.loadedSuccess({ products })),
              catchError((err) =>
                of(
                  fromProductsApi.loadedFailure({
                    errorMsg: err?.message ?? 'Failed to load catalog',
                  }),
                ),
              ),
            ),
          ),
        ),
    ),
  }));

export const productsViews = productsState.views;

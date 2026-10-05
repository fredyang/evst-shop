import { describe, it, expect } from 'vitest';
import { productsState } from './products.state';
import { fromProductsApi } from './products.events';
import { fromNavbar } from '../../ui/evst/ui.events';
import { fromProductCard, fromProductDetailsModal } from './product-interaction.events';
import { Product } from '../../../core/models/product.model';

const sampleProducts: Product[] = [
  {
    id: 'p1',
    name: 'Headphones',
    tagline: 'Wireless',
    description: 'Great audio',
    price: 100,
    originalPrice: 150,
    rating: 4.8,
    reviewCount: 50,
    category: 'Electronics',
    imageUrl: 'https://example.com/p1.jpg',
    stock: 5,
    tags: ['audio', 'wireless'],
    features: ['ANC'],
    reviews: [],
  },
  {
    id: 'p2',
    name: 'Hoodie',
    tagline: 'Warm',
    description: 'Organic cotton',
    price: 80,
    rating: 4.5,
    reviewCount: 30,
    category: 'Fashion',
    imageUrl: 'https://example.com/p2.jpg',
    stock: 0,
    tags: ['apparel', 'cotton'],
    features: ['Warm'],
    reviews: [],
  },
];

describe('Products State (EVST)', () => {
  it('should initialize with default filters and empty items', () => {
    const s = productsState.reducer(undefined, { type: 'INIT' });
    expect(s.items).toEqual([]);
    expect(s.selectedCategory).toBe('All');
    expect(s.sortOption).toBe('featured');
    expect(s.badgeFilter).toBe('all');
  });

  it('should load products on API success', () => {
    const s = productsState.reducer(
      undefined,
      fromProductsApi.loadedSuccess({ products: sampleProducts }),
    );
    expect(s.items.length).toBe(2);
    expect(s.loading).toBe(false);
  });

  it('should select product and clear selection', () => {
    let s = productsState.reducer(
      undefined,
      fromProductsApi.loadedSuccess({ products: sampleProducts }),
    );
    s = productsState.reducer(
      s,
      fromProductCard.detailsRequested({ id: 'p1' }),
    );
    expect(s.selectedId).toBe('p1');

    s = productsState.reducer(s, fromProductDetailsModal.dismissed());
    expect(s.selectedId).toBeNull();
  });

  it('should change category and search query', () => {
    let s = productsState.reducer(
      undefined,
      fromNavbar.categorySelected({ category: 'Fashion' }),
    );
    expect(s.selectedCategory).toBe('Fashion');

    s = productsState.reducer(
      s,
      fromNavbar.searchQueryChanged({ query: 'warm' }),
    );
    expect(s.searchQuery).toBe('warm');
  });
});

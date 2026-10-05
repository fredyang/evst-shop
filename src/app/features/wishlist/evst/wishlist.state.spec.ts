import { describe, it, expect } from 'vitest';
import { wishlistState } from './wishlist.state';
import { fromWishlistDrawer } from './wishlist.events';
import { fromProductCard } from '../../products/evst/product-interaction.events';
import { Product } from '../../../core/models/product.model';

const mockProduct: Product = {
  id: 'w-1',
  name: 'Aura Desk Lamp',
  tagline: 'Modern LED',
  description: 'Desc',
  price: 79.99,
  rating: 4.6,
  reviewCount: 92,
  category: 'Home & Living',
  imageUrl: 'https://example.com/lamp.jpg',
  stock: 19,
  tags: ['lighting'],
  features: ['LED'],
  reviews: [],
};

describe('Wishlist State (EVST)', () => {
  it('should toggle item into and out of wishlist', () => {
    let s = wishlistState.reducer(undefined, { type: 'INIT' });
    expect(s.items.length).toBe(0);

    // Toggle in
    s = wishlistState.reducer(
      s,
      fromProductCard.wishlistToggled({ product: mockProduct }),
    );
    expect(s.items.length).toBe(1);
    expect(s.items[0].id).toBe('w-1');

    // Toggle out
    s = wishlistState.reducer(
      s,
      fromProductCard.wishlistToggled({ product: mockProduct }),
    );
    expect(s.items.length).toBe(0);
  });

  it('should remove item and clear wishlist', () => {
    let s = wishlistState.reducer(
      undefined,
      fromProductCard.wishlistToggled({ product: mockProduct }),
    );
    expect(s.items.length).toBe(1);

    s = wishlistState.reducer(
      s,
      fromWishlistDrawer.itemRemoved({ productId: 'w-1' }),
    );
    expect(s.items.length).toBe(0);

    s = wishlistState.reducer(
      s,
      fromProductCard.wishlistToggled({ product: mockProduct }),
    );
    s = wishlistState.reducer(s, fromWishlistDrawer.cleared());
    expect(s.items.length).toBe(0);
  });
});

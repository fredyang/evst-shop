import { describe, it, expect } from 'vitest';
import { cartState } from './cart.state';
import { fromCartDrawer, fromPromoValidation } from './cart.events';
import { fromOrdersApi } from '../../checkout/evst/checkout.events';
import { fromProductCard } from '../../products/evst/product-interaction.events';
import { Product } from '../../../core/models/product.model';

const mockProduct: Product = {
  id: 'test-1',
  name: 'Test Headphones',
  tagline: 'Superb sound',
  description: 'Full description',
  price: 50.0,
  rating: 4.8,
  reviewCount: 100,
  category: 'Electronics',
  imageUrl: 'https://example.com/test.jpg',
  stock: 10,
  tags: ['audio'],
  features: ['ANC'],
  reviews: [],
};

describe('Cart State (EVST)', () => {
  it('should initialize with an empty cart', () => {
    const state = cartState.reducer(undefined, { type: 'INIT' });
    expect(state.items).toEqual([]);
    expect(state.promo).toBeNull();
  });

  it('should add item to cart on fromProductCard.addedToCart', () => {
    const s1 = cartState.reducer(
      undefined,
      fromProductCard.addedToCart({ product: mockProduct, quantity: 1 }),
    );
    expect(s1.items.length).toBe(1);
    expect(s1.items[0].quantity).toBe(1);

    // Adding same product increments quantity
    const s2 = cartState.reducer(
      s1,
      fromProductCard.addedToCart({ product: mockProduct, quantity: 2 }),
    );
    expect(s2.items.length).toBe(1);
    expect(s2.items[0].quantity).toBe(3);
  });

  it('should increment and decrement quantity', () => {
    let state = cartState.reducer(
      undefined,
      fromProductCard.addedToCart({ product: mockProduct, quantity: 2 }),
    );

    state = cartState.reducer(state, fromCartDrawer.quantityIncremented({ productId: 'test-1' }));
    expect(state.items[0].quantity).toBe(3);

    state = cartState.reducer(state, fromCartDrawer.quantityDecremented({ productId: 'test-1' }));
    expect(state.items[0].quantity).toBe(2);
  });

  it('should remove item when quantity decrements to 0', () => {
    let state = cartState.reducer(
      undefined,
      fromProductCard.addedToCart({ product: mockProduct, quantity: 1 }),
    );

    state = cartState.reducer(state, fromCartDrawer.quantityDecremented({ productId: 'test-1' }));
    expect(state.items.length).toBe(0);
  });

  it('should apply and remove promo codes', () => {
    let state = cartState.reducer(undefined, { type: 'INIT' });
    state = cartState.reducer(
      state,
      fromPromoValidation.promoApplied({
        promo: {
          code: 'SAVE20',
          discountPercent: 20,
          minSpend: 0,
          description: '20% off',
        },
      }),
    );
    expect(state.promo?.code).toBe('SAVE20');

    state = cartState.reducer(state, fromCartDrawer.promoCodeRemoved());
    expect(state.promo).toBeNull();
  });

  it('should clear cart on order completion', () => {
    let state = cartState.reducer(
      undefined,
      fromProductCard.addedToCart({ product: mockProduct, quantity: 2 }),
    );
    expect(state.items.length).toBe(1);

    state = cartState.reducer(
      state,
      fromOrdersApi.orderPlacedSuccess({
        order: {
          id: 'ORD-1',
          date: '2026-01-01T00:00:00.000Z',
          items: state.items,
          shippingAddress: {
            fullName: 'Jane Doe',
            email: 'jane@example.com',
            street: '742 Evergreen Terrace',
            city: 'Springfield',
            state: 'OR',
            zipCode: '97477',
            country: 'United States',
          },
          shippingSpeed: 'standard',
          subtotal: 100,
          discount: 0,
          shippingFee: 0,
          tax: 8,
          total: 108,
          status: 'confirmed',
          estimatedDelivery: 'Wed, Oct 7',
        },
      }),
    );
    expect(state.items.length).toBe(0);
  });
});

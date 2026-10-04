import { describe, it, expect } from 'vitest';
import { checkoutState, checkoutViews } from './checkout.state';
import {
  fromCheckoutPage,
  fromOrdersApi,
} from './checkout.events';
import { Order } from '../../../core/models/order.model';

describe('Checkout State (EVST)', () => {
  it('should initialize at step 1', () => {
    const s = checkoutState.reducer(undefined, { type: 'INIT' });
    expect(s.currentStep).toBe(1);
    expect(s.isSubmitting).toBe(false);
    expect(s.shippingSpeed).toBe('standard');
  });

  it('should transition between steps on stepSelected', () => {
    let s = checkoutState.reducer(undefined, { type: 'INIT' });
    s = checkoutState.reducer(s, fromCheckoutPage.stepSelected({ step: 3 }));
    expect(s.currentStep).toBe(3);
  });

  it('should update shipping address and speed', () => {
    let s = checkoutState.reducer(undefined, { type: 'INIT' });
    s = checkoutState.reducer(
      s,
      fromCheckoutPage.shippingInfoUpdated({
        address: { fullName: 'Alice Wonder', city: 'Portland' },
      }),
    );
    expect(s.shippingAddress.fullName).toBe('Alice Wonder');
    expect(s.shippingAddress.city).toBe('Portland');

    s = checkoutState.reducer(
      s,
      fromCheckoutPage.shippingSpeedSelected({ speed: 'express' }),
    );
    expect(s.shippingSpeed).toBe('express');
  });

  it('should record order on orderPlacedSuccess', () => {
    let s = checkoutState.reducer(undefined, { type: 'INIT' });
    s = checkoutState.reducer(s, fromCheckoutPage.submitOrder());
    expect(s.isSubmitting).toBe(true);

    const mockOrder: Order = {
      id: 'ORD-TEST123',
      date: new Date().toISOString(),
      items: [],
      shippingAddress: s.shippingAddress,
      shippingSpeed: 'standard',
      subtotal: 100,
      discount: 20,
      shippingFee: 0,
      tax: 6.4,
      total: 86.4,
      status: 'confirmed',
      estimatedDelivery: 'Wed, Oct 7',
    };

    s = checkoutState.reducer(
      s,
      fromOrdersApi.orderPlacedSuccess({ order: mockOrder }),
    );
    expect(s.isSubmitting).toBe(false);
    expect(s.latestOrder?.id).toBe('ORD-TEST123');
    expect(s.orders.length).toBe(1);
    expect(s.currentStep).toBe(4);
  });
});

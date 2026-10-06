import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Order } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class CheckoutService {
  processOrder(
    orderData: Omit<Order, 'id' | 'date' | 'status' | 'estimatedDelivery'>,
  ): Observable<Order> {
    // Basic verification
    if (!orderData.items || orderData.items.length === 0) {
      return throwError(() => new Error('Cannot process order with empty cart.'));
    }

    const orderId = 'ORD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const date = new Date().toISOString();

    // Delivery estimated 3 to 5 business days ahead
    const deliveryDate = new Date();
    deliveryDate.setDate(
      deliveryDate.getDate() +
        (orderData.shippingSpeed === 'overnight'
          ? 1
          : orderData.shippingSpeed === 'express'
            ? 2
            : 4),
    );

    const confirmedOrder: Order = {
      ...orderData,
      id: orderId,
      date,
      status: 'confirmed',
      estimatedDelivery: deliveryDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    };

    // Simulate 800ms payment processing
    return of(confirmedOrder).pipe(delay(800));
  }
}

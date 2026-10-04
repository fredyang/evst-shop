import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tasks } from '@evst/store';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { CheckoutService } from '../../../core/services/checkout.service';
import { cartViews } from '../../cart/evst/cart.state';
import { fromCheckout } from '../../cart/evst/cart.events';
import { fromNotification } from '../../ui/evst/ui.events';
import {
  fromCheckoutPage,
  fromOrdersApi,
} from './checkout.events';
import { checkoutViews } from './checkout.state';

export const checkoutTasks = tasks((on) => ({
  processCheckout: on(
    fromCheckoutPage.submitOrder,
    (pipe, service = inject(CheckoutService)) =>
      pipe(
        switchMap(() => {
          const items = cartViews.items.signal()();
          const subtotal = cartViews.subtotal.signal()();
          const discount = cartViews.discountAmount.signal()();
          let shippingFee = cartViews.shippingFee.signal()();
          const tax = cartViews.taxAmount.signal()();
          const shippingAddress = checkoutViews.shippingAddress.signal()();
          const shippingSpeed = checkoutViews.shippingSpeed.signal()();

          // Adjust shipping fee based on speed
          if (shippingSpeed === 'express') shippingFee += 9.99;
          if (shippingSpeed === 'overnight') shippingFee += 18.99;

          const total = Number(
            Math.max(0, subtotal - discount + shippingFee + tax).toFixed(2),
          );

          return service
            .processOrder({
              items,
              shippingAddress,
              shippingSpeed,
              subtotal,
              discount,
              shippingFee,
              tax,
              total,
            })
            .pipe(
              map((order) => fromOrdersApi.orderPlacedSuccess({ order })),
              catchError((err) =>
                of(
                  fromOrdersApi.orderPlacedFailure({
                    errorMsg: err?.message ?? 'Checkout failed. Please try again.',
                  }),
                ),
              ),
            );
        }),
      ),
  ),

  onOrderSuccess: on(
    fromOrdersApi.orderPlacedSuccess,
    (pipe, router = inject(Router)) =>
      pipe(
        tap(({ order }) => {
          router.navigate(['/order-success', order.id]);
        }),
        map(({ order }) =>
          fromNotification.show({
            id: 'order-' + order.id,
            message: `Order #${order.id} confirmed! Thank you for shopping with us.`,
            toastType: 'success',
            duration: 4000,
          }),
        ),
      ),
  ),

  completeCartOnOrderSuccess: on(
    fromOrdersApi.orderPlacedSuccess,
    (pipe) =>
      pipe(
        map(() => fromCheckout.orderCompleted()),
      ),
  ),
}));

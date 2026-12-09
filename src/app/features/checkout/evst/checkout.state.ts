import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { evst } from '@evst/ngrx-store';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import {
  Order,
  PaymentDetails,
  ShippingAddress,
  ShippingSpeed,
} from '../../../core/models/order.model';
import { CheckoutService } from '../../../core/services/checkout.service';
import { ToastService } from '../../../core/services/toast.service';
import { cartViews } from '../../cart/evst/cart.state';
import { fromCheckoutPage, fromOrderSuccessPage, fromOrdersApi } from './checkout.events';

interface CheckoutState {
  currentStep: number;
  shippingAddress: ShippingAddress;
  shippingSpeed: ShippingSpeed;
  payment: PaymentDetails;
  isSubmitting: boolean;
  submitError: string | null;
  latestOrder: Order | null;
  orders: Order[];
}

const initialAddress: ShippingAddress = {
  fullName: 'Jane Doe',
  email: 'jane.doe@example.com',
  street: '742 Evergreen Terrace',
  city: 'Springfield',
  state: 'OR',
  zipCode: '97477',
  country: 'United States',
};

const initialPayment: PaymentDetails = {
  cardNumber: '•••• •••• •••• 4242',
  cardHolder: 'Jane Doe',
  expiryMonth: '12',
  expiryYear: '28',
  cvv: '921',
};

const initialState: CheckoutState = {
  currentStep: 1,
  shippingAddress: initialAddress,
  shippingSpeed: 'standard',
  payment: initialPayment,
  isSubmitting: false,
  submitError: null,
  latestOrder: null,
  orders: [],
};

export const checkoutState = evst('checkout', initialState)
  .state((on) => ({
    initializeCheckout: on(fromCheckoutPage.entered, (current) => ({
      ...current,
      currentStep: 1,
      isSubmitting: false,
      submitError: null,
    })),
    selectCheckoutStep: on(fromCheckoutPage.stepSelected, (current, { step }) => ({
      ...current,
      currentStep: step,
    })),
    updateShippingAddress: on(fromCheckoutPage.shippingInfoUpdated, (current, { address }) => ({
      ...current,
      shippingAddress: {
        ...current.shippingAddress,
        ...address,
      },
    })),
    selectShippingSpeed: on(fromCheckoutPage.shippingSpeedSelected, (current, { speed }) => ({
      ...current,
      shippingSpeed: speed,
    })),
    updatePaymentDetails: on(fromCheckoutPage.paymentDetailsUpdated, (current, { payment }) => ({
      ...current,
      payment: {
        ...current.payment,
        ...payment,
      },
    })),
    beginOrderSubmission: on(fromCheckoutPage.orderSubmitted, (current) => ({
      ...current,
      isSubmitting: true,
      submitError: null,
    })),
    recordOrderSuccess: on(fromOrdersApi.orderPlacedSuccess, (current, { order }) => ({
      ...current,
      isSubmitting: false,
      submitError: null,
      latestOrder: order,
      orders: [order, ...current.orders],
      currentStep: 4,
    })),
    recordOrderFailure: on(fromOrdersApi.orderPlacedFailure, (current, { errorMsg }) => ({
      ...current,
      isSubmitting: false,
      submitError: errorMsg,
    })),
    restoreLatestOrder: on(fromOrderSuccessPage.entered, (current, { orderId }) => ({
      ...current,
      latestOrder: current.orders.find((o) => o.id === orderId) ?? current.latestOrder,
    })),
  }))
  .task((on, views) => ({
    processCheckout: on(
      fromCheckoutPage.orderSubmitted,
      (pipe, service = inject(CheckoutService)) =>
        pipe(
          withLatestFrom(
            cartViews.items.observable(),
            cartViews.subtotal.observable(),
            cartViews.discountAmount.observable(),
            cartViews.shippingFee.observable(),
            cartViews.taxAmount.observable(),
            views.shippingAddress.observable(),
            views.shippingSpeed.observable(),
          ),
          switchMap(
            ([
              ,
              items,
              subtotal,
              discount,
              baseShippingFee,
              tax,
              shippingAddress,
              shippingSpeed,
            ]) => {
              // Adjust shipping fee based on speed
              let shippingFee = baseShippingFee;
              if (shippingSpeed === 'express') shippingFee += 9.99;
              if (shippingSpeed === 'overnight') shippingFee += 18.99;

              const total = Number(Math.max(0, subtotal - discount + shippingFee + tax).toFixed(2));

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
            },
          ),
        ),
    ),

    onOrderSuccess: on(
      fromOrdersApi.orderPlacedSuccess,
      (pipe, router = inject(Router), toast = inject(ToastService)) =>
        pipe(
          tap(({ order }) => {
            router.navigate(['/order-success', order.id]);
            toast.show(
              `Order #${order.id} confirmed! Thank you for shopping with us.`,
              'success',
              4000,
            );
          }),
        ),
      { dispatch: false },
    ),
  }));

export const checkoutViews = checkoutState.views;

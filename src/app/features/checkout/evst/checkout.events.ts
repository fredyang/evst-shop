import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import {
  Order,
  PaymentDetails,
  ShippingAddress,
  ShippingSpeed,
} from '../../../core/models/order.model';

export const fromCheckoutPage = events('Checkout Page', {
  entered: emptyProps(),
  stepSelected: props<{ step: number }>(),
  shippingInfoUpdated: props<{ address: Partial<ShippingAddress> }>(),
  shippingSpeedSelected: props<{ speed: ShippingSpeed }>(),
  paymentDetailsUpdated: props<{ payment: Partial<PaymentDetails> }>(),
  orderSubmitted: emptyProps(),
});

export const fromOrdersApi = events('Orders API', {
  orderPlacedSuccess: props<{ order: Order }>(),
  orderPlacedFailure: props<{ errorMsg: string }>(),
});

export const fromOrderSuccessPage = events('Order Success Page', {
  entered: props<{ orderId: string }>(),
});

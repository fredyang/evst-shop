import { state, view } from '@evst/store';
import {
  Order,
  PaymentDetails,
  ShippingAddress,
  ShippingSpeed,
} from '../../../core/models/order.model';
import {
  fromCheckoutPage,
  fromOrderSuccessPage,
  fromOrdersApi,
} from './checkout.events';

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

export const checkoutState = state('checkout', initialState)
  .withViews(({ shippingAddress, payment, currentStep }) => ({
    isShippingValid: view(
      shippingAddress,
      (addr) =>
        Boolean(
          addr.fullName.trim() &&
            addr.email.trim() &&
            addr.street.trim() &&
            addr.city.trim() &&
            addr.zipCode.trim(),
        ),
    ),
    isPaymentValid: view(
      payment,
      (pay) =>
        Boolean(
          pay.cardNumber.trim().length >= 4 &&
            pay.cardHolder.trim() &&
            pay.cvv.trim().length >= 3,
        ),
    ),
    canProceedToPayment: view(
      shippingAddress,
      (addr) => Boolean(addr.fullName && addr.email && addr.street && addr.city),
    ),
  }))
  .on(fromCheckoutPage.enter, (current) => ({
    ...current,
    currentStep: 1,
    isSubmitting: false,
    submitError: null,
  }))
  .on(fromCheckoutPage.stepSelected, (current, { step }) => ({
    ...current,
    currentStep: step,
  }))
  .on(fromCheckoutPage.shippingInfoUpdated, (current, { address }) => ({
    ...current,
    shippingAddress: {
      ...current.shippingAddress,
      ...address,
    },
  }))
  .on(fromCheckoutPage.shippingSpeedSelected, (current, { speed }) => ({
    ...current,
    shippingSpeed: speed,
  }))
  .on(fromCheckoutPage.paymentDetailsUpdated, (current, { payment }) => ({
    ...current,
    payment: {
      ...current.payment,
      ...payment,
    },
  }))
  .on(fromCheckoutPage.submitOrder, (current) => ({
    ...current,
    isSubmitting: true,
    submitError: null,
  }))
  .on(fromOrdersApi.orderPlacedSuccess, (current, { order }) => ({
    ...current,
    isSubmitting: false,
    submitError: null,
    latestOrder: order,
    orders: [order, ...current.orders],
    currentStep: 4,
  }))
  .on(fromOrdersApi.orderPlacedFailure, (current, { errorMsg }) => ({
    ...current,
    isSubmitting: false,
    submitError: errorMsg,
  }))
  .on(fromOrderSuccessPage.enter, (current, { orderId }) => ({
    ...current,
    latestOrder: current.orders.find((o) => o.id === orderId) ?? current.latestOrder,
  }));

export const checkoutViews = checkoutState.views;

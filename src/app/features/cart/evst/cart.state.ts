import { inject } from '@angular/core';
import { evst, view } from '@evst/ngrx-store';
import { of } from 'rxjs';
import { map, switchMap, tap, withLatestFrom } from 'rxjs/operators';
import { CartItem, PromoCode } from '../../../core/models/cart.model';
import { StorageService } from '../../../core/services/storage.service';
import { ToastService } from '../../../core/services/toast.service';
import { fromAppShell } from '../../../app.events';
import { fromNavbar } from '../../../core/components/navbar/navbar.events';
import { fromCartDrawer, fromCartStorage, fromPromoValidation } from './cart.events';
import { fromOrdersApi } from '../../checkout/evst/checkout.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';
import { fromWishlistDrawer } from '../../wishlist/evst/wishlist.events';

interface CartState {
  items: CartItem[];
  promo: PromoCode | null;
  promoError: string | null;
  isDrawerOpen: boolean;
}

const VALID_PROMOS: Record<string, PromoCode> = {
  SAVE20: {
    code: 'SAVE20',
    discountPercent: 20,
    minSpend: 0,
    description: '20% off your entire order',
  },
  FREESHIP: {
    code: 'FREESHIP',
    discountPercent: 0,
    minSpend: 0,
    description: 'Free standard shipping',
  },
  WELCOME10: {
    code: 'WELCOME10',
    discountPercent: 0,
    discountAmount: 10,
    minSpend: 40,
    description: '$10 off orders over $40',
  },
};

const initialState: CartState = {
  items: [],
  promo: null,
  promoError: null,
  isDrawerOpen: false,
};

export const cartState = evst('cart', initialState)
  .view(({ items, promo }) => ({
    itemCount: view(items, (all) => all.reduce((acc, curr) => acc + curr.quantity, 0)),

    subtotal: view(items, (all) =>
      Number(all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0).toFixed(2)),
    ),

    discountAmount: view(items, promo, (all, currentPromo) => {
      if (!currentPromo) return 0;
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      if (currentPromo.discountAmount) {
        return Math.min(sub, currentPromo.discountAmount);
      }
      return Number(((sub * currentPromo.discountPercent) / 100).toFixed(2));
    }),

    shippingFee: view(items, promo, (all, currentPromo) => {
      if (all.length === 0) return 0;
      if (currentPromo?.code === 'FREESHIP') return 0;
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      return sub >= 75 ? 0 : 5.99;
    }),

    taxAmount: view(items, promo, (all, currentPromo) => {
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      let disc = 0;
      if (currentPromo) {
        disc = currentPromo.discountAmount
          ? currentPromo.discountAmount
          : (sub * currentPromo.discountPercent) / 100;
      }
      const taxable = Math.max(0, sub - disc);
      return Number((taxable * 0.08).toFixed(2));
    }),

    freeShippingProgress: view(items, (all) => {
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      return Math.min(100, Math.round((sub / 75) * 100));
    }),

    amountUntilFreeShipping: view(items, (all) => {
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      return Number(Math.max(0, 75 - sub).toFixed(2));
    }),
  }))
  .view(({ subtotal, discountAmount, shippingFee, taxAmount }) => ({
    grandTotal: view(subtotal, discountAmount, shippingFee, taxAmount, (sub, disc, ship, tax) =>
      Number(Math.max(0, sub - disc + ship + tax).toFixed(2)),
    ),
  }))
  .state((on) => ({
    addCartItem: on(
      fromProductCard.addedToCart,
      fromProductDetailsModal.addedToCart,
      fromWishlistDrawer.itemMovedToCart,
      (current, { product, quantity = 1 }) => {
        const existingIndex = current.items.findIndex((i) => i.product.id === product.id);
        let updatedItems: CartItem[];
        if (existingIndex > -1) {
          updatedItems = current.items.map((item, idx) =>
            idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item,
          );
        } else {
          updatedItems = [...current.items, { product, quantity }];
        }
        return {
          ...current,
          items: updatedItems,
        };
      },
    ),
    incrementItemQuantity: on(fromCartDrawer.quantityIncremented, (current, { productId }) => ({
      ...current,
      items: current.items.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),
    decrementItemQuantity: on(fromCartDrawer.quantityDecremented, (current, { productId }) => ({
      ...current,
      items: current.items
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    })),
    removeCartItem: on(fromCartDrawer.itemRemoved, (current, { productId }) => ({
      ...current,
      items: current.items.filter((item) => item.product.id !== productId),
    })),
    clearCart: on(fromCartDrawer.cleared, fromOrdersApi.orderPlacedSuccess, (current) => ({
      ...current,
      items: [],
      promo: null,
      promoError: null,
    })),
    restoreCart: on(fromCartStorage.loaded, (current, { items }) => ({
      ...current,
      items,
    })),
    applyPromo: on(fromPromoValidation.promoApplied, (current, { promo }) => ({
      ...current,
      promo,
      promoError: null,
    })),
    recordPromoRejection: on(fromPromoValidation.promoRejected, (current, { message }) => ({
      ...current,
      promoError: message,
    })),
    removePromo: on(fromCartDrawer.promoCodeRemoved, (current) => ({
      ...current,
      promo: null,
      promoError: null,
    })),
    openDrawer: on(fromNavbar.cartDrawerOpened, (current) => ({
      ...current,
      isDrawerOpen: true,
    })),
    closeDrawer: on(fromCartDrawer.closed, fromNavbar.wishlistDrawerOpened, (current) => ({
      ...current,
      isDrawerOpen: false,
    })),
  }))
  .task((on, views) => ({
    restoreFromStorage: on(fromAppShell.initialized, (pipe, storage = inject(StorageService)) =>
      pipe(map(() => fromCartStorage.loaded({ items: storage.getItem('novamart_cart', []) }))),
    ),

    validatePromo: on(fromCartDrawer.promoCodeSubmitted, (pipe) =>
      pipe(
        switchMap(({ code }) => {
          const upper = code.trim().toUpperCase();
          const promo = VALID_PROMOS[upper];
          if (!promo) {
            return of(
              fromPromoValidation.promoRejected({
                message: `Promo code "${code}" is invalid. Try "SAVE20" or "FREESHIP".`,
              }),
            );
          }
          return of(fromPromoValidation.promoApplied({ promo }));
        }),
      ),
    ),

    notifyOnAdd: on(
      fromProductCard.addedToCart,
      fromProductDetailsModal.addedToCart,
      fromWishlistDrawer.itemMovedToCart,
      (pipe, toast = inject(ToastService)) =>
        pipe(
          tap(({ product, quantity = 1 }) => {
            toast.show(
              `Added ${quantity > 1 ? `${quantity}x ` : ''}"${product.name}" to cart`,
              'success',
              2500,
            );
          }),
        ),
      { dispatch: false },
    ),

    saveToStorage: on(
      fromProductCard.addedToCart,
      fromProductDetailsModal.addedToCart,
      fromWishlistDrawer.itemMovedToCart,
      fromCartDrawer.quantityIncremented,
      fromCartDrawer.quantityDecremented,
      fromCartDrawer.itemRemoved,
      (pipe, storage = inject(StorageService)) =>
        pipe(
          withLatestFrom(views.items.observable()),
          tap(([, items]) => {
            storage.setItem('novamart_cart', items);
          }),
        ),
      { dispatch: false },
    ),

    clearStorage: on(
      fromCartDrawer.cleared,
      fromOrdersApi.orderPlacedSuccess,
      (pipe, storage = inject(StorageService)) =>
        pipe(
          tap(() => {
            storage.removeItem('novamart_cart');
          }),
        ),
      { dispatch: false },
    ),
  }));

export const cartViews = cartState.views;

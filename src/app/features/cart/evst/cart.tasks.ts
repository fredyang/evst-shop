import { inject } from '@angular/core';
import { task } from '@evst/store';
import { of } from 'rxjs';
import { map, mergeMap, switchMap, tap } from 'rxjs/operators';
import { StorageService } from '../../../core/services/storage.service';
import { PromoCode } from '../../../core/models/cart.model';
import { fromCartDrawer, fromCartStorage, fromCheckout, fromPromoValidation } from './cart.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';
import { fromWishlistDrawer } from '../../wishlist/evst/wishlist.events';
import { fromNotification } from '../../ui/evst/ui.events';
import { cartViews } from './cart.state';
import { fromAppShell } from '../../../app.events';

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

export const cartTasks = task.handle((on) => ({
  restoreFromStorage: on(fromAppShell.initialized, (pipe, storage = inject(StorageService)) =>
    pipe(map(() => fromCartStorage.loaded({ items: storage.getItem('novamart_cart', []) }))),
  ),
  notifyOnAdd: on(
    fromProductCard.addToCart,
    fromProductDetailsModal.addToCart,
    fromWishlistDrawer.itemMovedToCart,
    (pipe) =>
      pipe(
        map(({ product, quantity = 1 }) =>
          fromNotification.show({
            id: 'cart-add-' + Date.now(),
            message: `Added ${quantity > 1 ? `${quantity}x ` : ''}"${product.name}" to cart`,
            toastType: 'success',
            duration: 2500,
          }),
        ),
      ),
  ),

  validatePromo: on(fromCartDrawer.applyPromoCode, (pipe) =>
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

  saveToStorage: on(
    fromProductCard.addToCart,
    fromProductDetailsModal.addToCart,
    fromCartDrawer.incrementQuantity,
    fromCartDrawer.decrementQuantity,
    fromCartDrawer.removeItem,
    (pipe, storage = inject(StorageService)) =>
      pipe(
        tap(() => {
          // Read current items from view signal and save
          const items = cartViews.items.signal()();
          storage.setItem('novamart_cart', items);
        }),
      ),
    { dispatch: false },
  ),

  saveAfterWishlistMove: on(
    fromWishlistDrawer.itemMovedToCart,
    (pipe, storage = inject(StorageService)) =>
      pipe(tap(() => storage.setItem('novamart_cart', cartViews.items.signal()()))),
    { dispatch: false },
  ),

  clearStorage: on(
    fromCartDrawer.clearCart,
    fromCheckout.orderCompleted,
    (pipe, storage = inject(StorageService)) =>
      pipe(
        tap(() => {
          storage.removeItem('novamart_cart');
        }),
      ),
    { dispatch: false },
  ),
}));

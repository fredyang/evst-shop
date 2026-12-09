import { evst } from '@evst/ngrx-store';
import { map, mergeMap, timer, withLatestFrom } from 'rxjs';
import { Toast } from '../../../core/models/toast.model';
import { fromCartDrawer } from '../../cart/evst/cart.events';
import { fromOrdersApi } from '../../checkout/evst/checkout.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';
import { fromWishlistDrawer } from '../../wishlist/evst/wishlist.events';
import { wishlistViews } from '../../wishlist/evst/wishlist.state';
import { fromNavbar, fromToast, fromToastScheduler } from './ui.events';

interface UiState {
  toasts: Toast[];
  isCartDrawerOpen: boolean;
  isWishlistDrawerOpen: boolean;
  isMobileNavOpen: boolean;
}

const initialState: UiState = {
  toasts: [],
  isCartDrawerOpen: false,
  isWishlistDrawerOpen: false,
  isMobileNavOpen: false,
};

export const uiState = evst('ui', initialState).state((on) => ({
  openCartDrawer: on(fromNavbar.cartDrawerOpened, (current) => ({
    ...current,
    isCartDrawerOpen: true,
    isWishlistDrawerOpen: false,
  })),
  openWishlistDrawer: on(fromNavbar.wishlistDrawerOpened, (current) => ({
    ...current,
    isWishlistDrawerOpen: true,
    isCartDrawerOpen: false,
  })),
  toggleMobileMenu: on(fromNavbar.mobileMenuToggled, (current) => ({
    ...current,
    isMobileNavOpen: !current.isMobileNavOpen,
  })),
  closeCartDrawer: on(fromCartDrawer.closed, (current) => ({
    ...current,
    isCartDrawerOpen: false,
  })),
  closeWishlistDrawer: on(fromWishlistDrawer.closed, (current) => ({
    ...current,
    isWishlistDrawerOpen: false,
  })),
  showToast: on(
    fromToastScheduler.queued,
    (current, { id, message, toastType = 'info', duration = 3000 }) => ({
      ...current,
      toasts: [...current.toasts, { id, message, type: toastType, duration }],
    }),
  ),
  dismissToast: on(fromToast.dismissed, fromToastScheduler.expired, (current, { id }) => ({
    ...current,
    toasts: current.toasts.filter((t) => t.id !== id),
  })),
}))
  .task((on) => ({
    notifyOnCartAdd: on(
      fromProductCard.addedToCart,
      fromProductDetailsModal.addedToCart,
      fromWishlistDrawer.itemMovedToCart,
      (pipe) =>
        pipe(
          map(({ product, quantity = 1 }) =>
            fromToastScheduler.queued({
              id: 'cart-add-' + Date.now(),
              message: `Added ${quantity > 1 ? `${quantity}x ` : ''}"${product.name}" to cart`,
              toastType: 'success',
              duration: 2500,
            }),
          ),
        ),
    ),

    notifyOnWishlistToggle: on(
      fromProductCard.wishlistToggled,
      fromProductDetailsModal.wishlistToggled,
      (pipe) =>
        pipe(
          withLatestFrom(wishlistViews.items.observable()),
          map(([{ product }, items]) => {
            const isNowInWishlist = items.some((p) => p.id === product.id);
            return fromToastScheduler.queued({
              id: 'wishlist-' + Date.now(),
              message: isNowInWishlist
                ? `Saved "${product.name}" to wishlist`
                : `Removed "${product.name}" from wishlist`,
              toastType: isNowInWishlist ? 'success' : 'info',
              duration: 2000,
            });
          }),
        ),
    ),

    notifyOnOrderSuccess: on(fromOrdersApi.orderPlacedSuccess, (pipe) =>
      pipe(
        map(({ order }) =>
          fromToastScheduler.queued({
            id: 'order-' + order.id,
            message: `Order #${order.id} confirmed! Thank you for shopping with us.`,
            toastType: 'success',
            duration: 4000,
          }),
        ),
      ),
    ),

    autoDismiss: on(fromToastScheduler.queued, (pipe) =>
      pipe(
        mergeMap(({ id, duration = 3000 }) =>
          timer(duration).pipe(map(() => fromToastScheduler.expired({ id }))),
        ),
      ),
    ),
  }));

export const uiViews = uiState.views;

import { inject } from '@angular/core';
import { evst, view } from '@evst/ngrx-store';
import { map, tap, withLatestFrom } from 'rxjs/operators';
import { Product } from '../../../core/models/product.model';
import { StorageService } from '../../../core/services/storage.service';
import { ToastService } from '../../../core/services/toast.service';
import { fromAppShell } from '../../../app.events';
import { fromNavbar } from '../../../core/components/navbar/navbar.events';
import { fromWishlistDrawer, fromWishlistStorage } from './wishlist.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';

interface WishlistState {
  items: Product[];
  isDrawerOpen: boolean;
}

const initialState: WishlistState = {
  items: [],
  isDrawerOpen: false,
};

export const wishlistState = evst('wishlist', initialState)
  .view(({ items }) => ({
    itemCount: view(items, (all) => all.length),
    itemIds: view(items, (all) => all.map((p) => p.id)),
  }))
  .state((on) => ({
    toggleWishlistItem: on(
      fromProductCard.wishlistToggled,
      fromProductDetailsModal.wishlistToggled,
      (current, { product }) => {
        const exists = current.items.some((p) => p.id === product.id);
        return {
          ...current,
          items: exists
            ? current.items.filter((p) => p.id !== product.id)
            : [...current.items, product],
        };
      },
    ),
    removeWishlistItem: on(fromWishlistDrawer.itemRemoved, (current, { productId }) => ({
      ...current,
      items: current.items.filter((p) => p.id !== productId),
    })),
    removeMovedWishlistItem: on(fromWishlistDrawer.itemMovedToCart, (current, { product }) => ({
      ...current,
      items: current.items.filter((p) => p.id !== product.id),
    })),
    clearWishlist: on(fromWishlistDrawer.cleared, (current) => ({
      ...current,
      items: [],
    })),
    restoreWishlist: on(fromWishlistStorage.loaded, (current, { items }) => ({
      ...current,
      items,
    })),
    openDrawer: on(fromNavbar.wishlistDrawerOpened, (current) => ({
      ...current,
      isDrawerOpen: true,
    })),
    closeDrawer: on(fromWishlistDrawer.closed, fromNavbar.cartDrawerOpened, (current) => ({
      ...current,
      isDrawerOpen: false,
    })),
  }))
  .task((on, views) => ({
    restoreFromStorage: on(fromAppShell.initialized, (pipe, storage = inject(StorageService)) =>
      pipe(
        map(() => fromWishlistStorage.loaded({ items: storage.getItem('novamart_wishlist', []) })),
      ),
    ),

    notifyOnToggle: on(
      fromProductCard.wishlistToggled,
      fromProductDetailsModal.wishlistToggled,
      (pipe, toast = inject(ToastService)) =>
        pipe(
          withLatestFrom(views.items.observable()),
          tap(([{ product }, items]) => {
            const isNowInWishlist = items.some((p) => p.id === product.id);
            toast.show(
              isNowInWishlist
                ? `Saved "${product.name}" to wishlist`
                : `Removed "${product.name}" from wishlist`,
              isNowInWishlist ? 'success' : 'info',
              2000,
            );
          }),
        ),
      { dispatch: false },
    ),

    saveWishlistStorage: on(
      fromProductCard.wishlistToggled,
      fromProductDetailsModal.wishlistToggled,
      fromWishlistDrawer.itemRemoved,
      fromWishlistDrawer.itemMovedToCart,
      fromWishlistDrawer.cleared,
      (pipe, storage = inject(StorageService)) =>
        pipe(
          withLatestFrom(views.items.observable()),
          tap(([, items]) => {
            storage.setItem('novamart_wishlist', items);
          }),
        ),
      { dispatch: false },
    ),
  }));

export const wishlistViews = wishlistState.views;

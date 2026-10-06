import { inject } from '@angular/core';
import { task } from '@evst/store';
import { map, tap } from 'rxjs/operators';
import { StorageService } from '../../../core/services/storage.service';
import { fromWishlistDrawer, fromWishlistStorage } from './wishlist.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';
import { fromNotification } from '../../ui/evst/ui.events';
import { wishlistViews } from './wishlist.state';
import { fromAppShell } from '../../../app.events';

export const wishlistTasks = task.handle((on) => ({
  restoreFromStorage: on(fromAppShell.initialized, (pipe, storage = inject(StorageService)) =>
    pipe(
      map(() => fromWishlistStorage.loaded({ items: storage.getItem('novamart_wishlist', []) })),
    ),
  ),
  notifyOnToggle: on(
    fromProductCard.wishlistToggled,
    fromProductDetailsModal.wishlistToggled,
    (pipe) =>
      pipe(
        map(({ product }) => {
          const isNowInWishlist = wishlistViews.items
            .signal()()
            .some((p) => p.id === product.id);
          return fromNotification.show({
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

  saveWishlistStorage: on(
    fromProductCard.wishlistToggled,
    fromProductDetailsModal.wishlistToggled,
    fromWishlistDrawer.itemRemoved,
    fromWishlistDrawer.itemMovedToCart,
    fromWishlistDrawer.cleared,
    (pipe, storage = inject(StorageService)) =>
      pipe(
        tap(() => {
          const items = wishlistViews.items.signal()();
          storage.setItem('novamart_wishlist', items);
        }),
      ),
    { dispatch: false },
  ),
}));

import { inject } from '@angular/core';
import { tasks } from '@evst/store';
import { map, tap } from 'rxjs/operators';
import { StorageService } from '../../../core/services/storage.service';
import { fromWishlist } from './wishlist.events';
import { fromProductCard } from '../../cart/evst/cart.events';
import { fromNotification } from '../../ui/evst/ui.events';
import { wishlistViews } from './wishlist.state';

export const wishlistTasks = tasks((on) => ({
  moveItemToCart: on(fromWishlist.moveToCart, (pipe) =>
    pipe(map(({ product }) => fromProductCard.addToCart({ product, quantity: 1 }))),
  ),

  notifyOnToggle: on(fromWishlist.toggleItem, (pipe) =>
    pipe(
      map(({ product }) => {
        const isNowInWishlist = wishlistViews.items.signal()().some((p) => p.id === product.id);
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
    fromWishlist.toggleItem,
    fromWishlist.removeItem,
    fromWishlist.moveToCart,
    fromWishlist.clear,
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

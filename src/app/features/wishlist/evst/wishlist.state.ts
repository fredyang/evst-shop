import { state, view } from '@evst/store';
import { Product } from '../../../core/models/product.model';
import { fromWishlistDrawer, fromWishlistStorage } from './wishlist.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';

interface WishlistState {
  items: Product[];
}

const initialState: WishlistState = {
  items: [],
};

export const wishlistState = state('wishlist', initialState)
  .extraViews(({ items }) => ({
    itemCount: view(items, (all) => all.length),
    itemIds: view(items, (all) => all.map((p) => p.id)),
  }))
  .handle((on) => ({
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
  }));

export const wishlistViews = wishlistState.views;

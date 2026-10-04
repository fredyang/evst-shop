import { state, view } from '@evst/store';
import { Product } from '../../../core/models/product.model';
import { fromWishlist } from './wishlist.events';

interface WishlistState {
  items: Product[];
}

const initialState: WishlistState = {
  items: [],
};

export const wishlistState = state('wishlist', initialState)
  .withViews(({ items }) => ({
    itemCount: view(items, (all) => all.length),
    itemIds: view(items, (all) => all.map((p) => p.id)),
  }))
  .on(fromWishlist.toggleItem, (current, { product }) => {
    const exists = current.items.some((p) => p.id === product.id);
    return {
      ...current,
      items: exists
        ? current.items.filter((p) => p.id !== product.id)
        : [...current.items, product],
    };
  })
  .on(fromWishlist.removeItem, (current, { productId }) => ({
    ...current,
    items: current.items.filter((p) => p.id !== productId),
  }))
  .on(fromWishlist.moveToCart, (current, { product }) => ({
    ...current,
    items: current.items.filter((p) => p.id !== product.id),
  }))
  .on(fromWishlist.clear, (current) => ({
    ...current,
    items: [],
  }));

export const wishlistViews = wishlistState.views;

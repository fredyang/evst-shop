import { state, view } from '@evst/store';
import { CartItem, PromoCode } from '../../../core/models/cart.model';
import { fromCartDrawer, fromCartStorage, fromCheckout, fromPromoValidation } from './cart.events';
import {
  fromProductCard,
  fromProductDetailsModal,
} from '../../products/evst/product-interaction.events';
import { fromWishlistDrawer } from '../../wishlist/evst/wishlist.events';

interface CartState {
  items: CartItem[];
  promo: PromoCode | null;
  promoError: string | null;
}

const initialState: CartState = {
  items: [],
  promo: null,
  promoError: null,
};

export const cartState = state('cart', initialState)
  .extraViews(({ items, promo }) => ({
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

    freeShippingThreshold: view(items, () => 75),

    freeShippingProgress: view(items, (all) => {
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      return Math.min(100, Math.round((sub / 75) * 100));
    }),

    amountUntilFreeShipping: view(items, (all) => {
      const sub = all.reduce((acc, curr) => acc + curr.product.price * curr.quantity, 0);
      return Number(Math.max(0, 75 - sub).toFixed(2));
    }),
  }))
  .extraViews(({ subtotal, discountAmount, shippingFee, taxAmount }) => ({
    grandTotal: view(subtotal, discountAmount, shippingFee, taxAmount, (sub, disc, ship, tax) =>
      Number(Math.max(0, sub - disc + ship + tax).toFixed(2)),
    ),
  }))
  .handle((on) => ({
    addCartItem: on(
      fromProductCard.addToCart,
      fromProductDetailsModal.addToCart,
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
    incrementItemQuantity: on(fromCartDrawer.incrementQuantity, (current, { productId }) => ({
      ...current,
      items: current.items.map((item) =>
        item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),
    decrementItemQuantity: on(fromCartDrawer.decrementQuantity, (current, { productId }) => ({
      ...current,
      items: current.items
        .map((item) =>
          item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    })),
    removeCartItem: on(fromCartDrawer.removeItem, (current, { productId }) => ({
      ...current,
      items: current.items.filter((item) => item.product.id !== productId),
    })),
    clearCart: on(fromCartDrawer.clearCart, fromCheckout.orderCompleted, (current) => ({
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
    removePromo: on(fromCartDrawer.removePromoCode, (current) => ({
      ...current,
      promo: null,
      promoError: null,
    })),
  }));

export const cartViews = cartState.views;

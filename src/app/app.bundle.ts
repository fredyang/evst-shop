import { bundle } from '@evst/ngrx-store';
import { productsBundle } from './features/products/evst/products.bundle';
import { cartBundle } from './features/cart/evst/cart.bundle';
import { wishlistBundle } from './features/wishlist/evst/wishlist.bundle';
import { checkoutBundle } from './features/checkout/evst/checkout.bundle';
import { uiBundle } from './features/ui/evst/ui.bundle';

export const appBundle = bundle(
  productsBundle,
  cartBundle,
  wishlistBundle,
  checkoutBundle,
  uiBundle,
);

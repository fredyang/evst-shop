import { bundle } from '@evst/ngrx-store';
import { productsState } from './features/products/evst/products.state';
import { cartState } from './features/cart/evst/cart.state';
import { wishlistState } from './features/wishlist/evst/wishlist.state';
import { checkoutState } from './features/checkout/evst/checkout.state';
import { uiState } from './features/ui/evst/ui.state';

export const appBundle = bundle(
  productsState,
  cartState,
  wishlistState,
  checkoutState,
  uiState,
);

import { evst } from '@evst/ngrx-store';
import { fromCartDrawer } from '../../cart/evst/cart.events';
import { fromWishlistDrawer } from '../../wishlist/evst/wishlist.events';
import { fromNavbar } from './ui.events';

interface UiState {
  isCartDrawerOpen: boolean;
  isWishlistDrawerOpen: boolean;
}

const initialState: UiState = {
  isCartDrawerOpen: false,
  isWishlistDrawerOpen: false,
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
  closeCartDrawer: on(fromCartDrawer.closed, (current) => ({
    ...current,
    isCartDrawerOpen: false,
  })),
  closeWishlistDrawer: on(fromWishlistDrawer.closed, (current) => ({
    ...current,
    isWishlistDrawerOpen: false,
  })),
}));

export const uiViews = uiState.views;

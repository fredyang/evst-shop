import { evst } from '@evst/ngrx-store';
import { Toast } from '../../../core/models/toast.model';
import { fromDrawer, fromNavbar, fromNotification, fromToast } from './ui.events';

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
  openCartDrawer: on(fromNavbar.openCartDrawer, (current) => ({
    ...current,
    isCartDrawerOpen: true,
    isWishlistDrawerOpen: false,
  })),
  openWishlistDrawer: on(fromNavbar.openWishlistDrawer, (current) => ({
    ...current,
    isWishlistDrawerOpen: true,
    isCartDrawerOpen: false,
  })),
  toggleMobileMenu: on(fromNavbar.toggleMobileMenu, (current) => ({
    ...current,
    isMobileNavOpen: !current.isMobileNavOpen,
  })),
  closeCartDrawer: on(fromDrawer.closeCart, (current) => ({
    ...current,
    isCartDrawerOpen: false,
  })),
  closeWishlistDrawer: on(fromDrawer.closeWishlist, (current) => ({
    ...current,
    isWishlistDrawerOpen: false,
  })),
  showToast: on(
    fromNotification.show,
    (current, { id, message, toastType = 'info', duration = 3000 }) => ({
      ...current,
      toasts: [...current.toasts, { id, message, type: toastType, duration }],
    }),
  ),
  dismissToast: on(fromToast.dismiss, (current, { id }) => ({
    ...current,
    toasts: current.toasts.filter((t) => t.id !== id),
  })),
}));

export const uiViews = uiState.views;

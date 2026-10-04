import { state } from '@evst/store';
import { Toast } from '../../../core/models/toast.model';
import {
  fromDrawer,
  fromNavbar,
  fromNotification,
  fromToast,
} from './ui.events';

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

export const uiState = state('ui', initialState)
  .on(fromNavbar.openCartDrawer, (current) => ({
    ...current,
    isCartDrawerOpen: true,
    isWishlistDrawerOpen: false,
  }))
  .on(fromNavbar.openWishlistDrawer, (current) => ({
    ...current,
    isWishlistDrawerOpen: true,
    isCartDrawerOpen: false,
  }))
  .on(fromNavbar.toggleMobileMenu, (current) => ({
    ...current,
    isMobileNavOpen: !current.isMobileNavOpen,
  }))
  .on(fromDrawer.closeAll, (current) => ({
    ...current,
    isCartDrawerOpen: false,
    isWishlistDrawerOpen: false,
    isMobileNavOpen: false,
  }))
  .on(fromDrawer.closeCart, (current) => ({
    ...current,
    isCartDrawerOpen: false,
  }))
  .on(fromDrawer.closeWishlist, (current) => ({
    ...current,
    isWishlistDrawerOpen: false,
  }))
  .on(fromNotification.show, (current, { id, message, toastType = 'info', duration = 3000 }) => ({
    ...current,
    toasts: [...current.toasts, { id, message, type: toastType, duration }],
  }))
  .on(fromToast.dismiss, fromNotification.dismissRequested, (current, { id }) => ({
    ...current,
    toasts: current.toasts.filter((t) => t.id !== id),
  }));

export const uiViews = uiState.views;

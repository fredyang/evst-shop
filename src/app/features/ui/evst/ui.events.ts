import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/store';
import { ToastType } from '../../../core/models/toast.model';

export const fromNavbar = events('Navbar', {
  toggleMobileMenu: emptyProps(),
  openCartDrawer: emptyProps(),
  openWishlistDrawer: emptyProps(),
});

export const fromToast = events('Toast', {
  dismiss: props<{ id: string }>(),
});

export const fromNotification = events('Notification', {
  show: props<{ id: string; message: string; toastType?: ToastType; duration?: number }>(),
  dismissRequested: props<{ id: string }>(),
});

export const fromDrawer = events('Drawer', {
  closeAll: emptyProps(),
  closeCart: emptyProps(),
  closeWishlist: emptyProps(),
});

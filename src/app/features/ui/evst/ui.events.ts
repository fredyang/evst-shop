import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { ToastType } from '../../../core/models/toast.model';
import { ProductCategory } from '../../../core/models/product.model';

export const fromNavbar = events('Navbar', {
  toggleMobileMenu: emptyProps(),
  openCartDrawer: emptyProps(),
  openWishlistDrawer: emptyProps(),
  categorySelected: props<{ category: ProductCategory }>(),
  searchQueryChanged: props<{ query: string }>(),
  searchCleared: emptyProps(),
  homeSelected: emptyProps(),
});

export const fromToast = events('Toast', {
  dismiss: props<{ id: string }>(),
});

export const fromNotification = events('Notification', {
  show: props<{ id: string; message: string; toastType?: ToastType; duration?: number }>(),
});

export const fromDrawer = events('Drawer', {
  closeCart: emptyProps(),
  closeWishlist: emptyProps(),
});

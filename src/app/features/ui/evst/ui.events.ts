import { emptyProps, props } from '@ngrx/store';
import { events } from '@evst/ngrx-store';
import { ToastType } from '../../../core/models/toast.model';
import { ProductCategory } from '../../../core/models/product.model';

export const fromNavbar = events('Navbar', {
  mobileMenuToggled: emptyProps(),
  cartDrawerOpened: emptyProps(),
  wishlistDrawerOpened: emptyProps(),
  categorySelected: props<{ category: ProductCategory }>(),
  searchQueryChanged: props<{ query: string }>(),
  searchCleared: emptyProps(),
  homeSelected: emptyProps(),
});

export const fromToast = events('Toast', {
  dismissed: props<{ id: string }>(),
});

export const fromToastScheduler = events('Toast Scheduler', {
  queued: props<{ id: string; message: string; toastType?: ToastType; duration?: number }>(),
  expired: props<{ id: string }>(),
});

import { Routes } from '@angular/router';
import { CatalogPageComponent } from './features/products/pages/catalog-page/catalog-page.component';
import { CheckoutPageComponent } from './features/checkout/pages/checkout-page/checkout-page.component';
import { OrderSuccessPageComponent } from './features/checkout/pages/order-success-page/order-success-page.component';

export const routes: Routes = [
  {
    path: '',
    component: CatalogPageComponent,
    title: 'EVST Shop — Event-First NgRx Demo',
  },
  {
    path: 'checkout',
    component: CheckoutPageComponent,
    title: 'Secure Checkout — EVST Shop',
  },
  {
    path: 'order-success/:id',
    component: OrderSuccessPageComponent,
    title: 'Order Confirmed — EVST Shop',
  },
  {
    path: '**',
    redirectTo: '',
  },
];

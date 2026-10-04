import { Routes } from '@angular/router';
import { CatalogPageComponent } from './features/products/pages/catalog-page/catalog-page.component';
import { CheckoutPageComponent } from './features/checkout/pages/checkout-page/checkout-page.component';
import { OrderSuccessPageComponent } from './features/checkout/pages/order-success-page/order-success-page.component';

export const routes: Routes = [
  {
    path: '',
    component: CatalogPageComponent,
    title: 'NovaMart — Modern Curated Lifestyle Store',
  },
  {
    path: 'checkout',
    component: CheckoutPageComponent,
    title: 'Secure Checkout — NovaMart',
  },
  {
    path: 'order-success/:id',
    component: OrderSuccessPageComponent,
    title: 'Order Confirmed — NovaMart',
  },
  {
    path: '**',
    redirectTo: '',
  },
];

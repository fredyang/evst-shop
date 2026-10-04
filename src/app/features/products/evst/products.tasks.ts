import { inject } from '@angular/core';
import { tasks } from '@evst/store';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ProductsDataService } from '../../../core/services/products-data.service';
import { fromProductsApi, fromProductsPage } from './products.events';

export const productsTasks = tasks((on) => ({
  loadProducts: on(
    fromProductsPage.enter,
    (pipe, service = inject(ProductsDataService)) =>
      pipe(
        switchMap(() =>
          service.getProducts().pipe(
            map((products) => fromProductsApi.loadedSuccess({ products })),
            catchError((err) =>
              of(
                fromProductsApi.loadedFailure({
                  errorMsg: err?.message ?? 'Failed to load catalog',
                }),
              ),
            ),
          ),
        ),
      ),
  ),
}));

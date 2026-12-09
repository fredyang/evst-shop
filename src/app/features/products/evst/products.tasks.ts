import { inject } from '@angular/core';
import { task } from '@evst/ngrx-store';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ProductsDataService } from '../../../core/services/products-data.service';
import { fromCatalogPage, fromProductsApi } from './products.events';

export const productsTasks = task((on) => ({
  loadProducts: on(
    fromCatalogPage.entered,
    fromCatalogPage.loadRetried,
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

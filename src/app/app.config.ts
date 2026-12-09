import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideEvstStore } from '@evst/ngrx-store';
import { appBundle } from './app.bundle';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withViewTransitions()),
    provideEvstStore({
      devtools: { name: 'NovaMart E-Commerce Store' },
    }),
    appBundle.provide(),
  ],
};

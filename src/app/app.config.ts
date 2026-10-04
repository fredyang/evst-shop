import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideEvst } from '@evst/store';
import { appBundle } from './app.bundle';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withViewTransitions()),
    provideEvst({
      devtools: { name: 'NovaMart E-Commerce Store' },
    }),
    appBundle.provide(),
  ],
};

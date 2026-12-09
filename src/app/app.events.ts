import { emptyProps } from '@ngrx/store';
import { events } from '@evst/ngrx-store';

export const fromAppShell = events('Application Shell', {
  initialized: emptyProps(),
});

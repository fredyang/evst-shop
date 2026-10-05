import { emptyProps } from '@ngrx/store';
import { events } from '@evst/store';

export const fromAppShell = events('Application Shell', { initialized: emptyProps() });

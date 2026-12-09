import { bundle } from '@evst/ngrx-store';
import { checkoutState } from './checkout.state';
import { checkoutTasks } from './checkout.tasks';

export const checkoutBundle = bundle(checkoutState, checkoutTasks);

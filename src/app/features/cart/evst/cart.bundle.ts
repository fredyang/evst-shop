import { bundle } from '@evst/ngrx-store';
import { cartState } from './cart.state';
import { cartTasks } from './cart.tasks';

export const cartBundle = bundle(cartState, cartTasks);

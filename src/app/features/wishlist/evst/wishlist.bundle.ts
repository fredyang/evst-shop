import { bundle } from '@evst/ngrx-store';
import { wishlistState } from './wishlist.state';
import { wishlistTasks } from './wishlist.tasks';

export const wishlistBundle = bundle(wishlistState, wishlistTasks);

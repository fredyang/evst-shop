import { bundle } from '@evst/store';
import { productsState } from './products.state';
import { productsTasks } from './products.tasks';

export const productsBundle = bundle(productsState, productsTasks);

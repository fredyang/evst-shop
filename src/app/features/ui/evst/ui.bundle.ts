import { bundle } from '@evst/ngrx-store';
import { uiState } from './ui.state';
import { uiTasks } from './ui.tasks';

export const uiBundle = bundle(uiState, uiTasks);

import { task } from '@evst/store';
import { mergeMap, timer, map } from 'rxjs';
import { fromNotification, fromToast } from './ui.events';

export const uiTasks = task.handle((on) => ({
  autoDismiss: on(fromNotification.show, (pipe) =>
    pipe(
      mergeMap(({ id, duration = 3000 }) =>
        timer(duration).pipe(map(() => fromToast.dismiss({ id }))),
      ),
    ),
  ),
}));

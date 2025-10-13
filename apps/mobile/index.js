import 'expo-router/entry';

import { onEvent } from './app/lib/eventBus';
import { logEvent } from './app/lib/engagement';

const globalKey = '__likkleJamaicaEngagementSub';
const globalScope = globalThis;

if (!globalScope[globalKey]) {
  globalScope[globalKey] = onEvent((event) => {
    logEvent(event).catch(() => undefined);
  });
}

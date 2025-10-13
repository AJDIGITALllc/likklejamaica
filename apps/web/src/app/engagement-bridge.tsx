'use client';

import { useEffect } from 'react';
import { onEvent } from '@/lib/eventBus';
import { logEvent } from '@/lib/engagement';

export function EngagementBridge() {
  useEffect(() => {
    const unsubscribe = onEvent((event) => {
      logEvent(event).catch(() => undefined);
    });

    return unsubscribe;
  }, []);

  return null;
}

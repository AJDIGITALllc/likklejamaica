export type EngagementEvent = {
  type: 'view' | 'like' | 'replay' | 'share' | 'cta' | 'follow';
  clipId: string;
  ts: number;
  dwellMs?: number;
  meta?: Record<string, unknown>;
};

const subscribers = new Set<(event: EngagementEvent) => void>();

export const onEvent = (handler: (event: EngagementEvent) => void) => {
  subscribers.add(handler);
  return () => subscribers.delete(handler);
};

export const emit = (event: EngagementEvent) => {
  subscribers.forEach((handler) => handler(event));
};

export type EngagementEvent = {
  type: 'view' | 'like' | 'replay' | 'share' | 'cta' | 'follow';
  clipId: string;
  ts: number;
  dwellMs?: number;
  meta?: Record<string, unknown>;
};

const subs = new Set<(event: EngagementEvent) => void>();

export const onEvent = (fn: (event: EngagementEvent) => void) => {
  subs.add(fn);
  return () => subs.delete(fn);
};

export const emit = (event: EngagementEvent) => {
  subs.forEach((fn) => fn(event));
};

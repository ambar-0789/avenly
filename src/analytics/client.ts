import { api } from '../lib/api';

type AnalyticsEvent = Record<string, unknown>;

const queue: AnalyticsEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;

export function enqueueAnalyticsEvent(event: AnalyticsEvent) {
  queue.push(event);
  if (!flushTimer) {
    flushTimer = setTimeout(() => {
      void flushAnalyticsQueue();
    }, 2000);
  }
}

export async function flushAnalyticsQueue() {
  if (!queue.length) {
    flushTimer = null;
    return;
  }

  const batch = queue.splice(0, 100);
  flushTimer = null;

  try {
    await api.sendAnalytics(batch);
  } catch {
    queue.unshift(...batch);
  }
}

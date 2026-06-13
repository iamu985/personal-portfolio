/**
 * Global analytics click bindings.
 *
 * Responsibility:
 * - Bridge declarative `data-analytics-event` attributes to the typed
 *   `trackEvent` helper, so pages stay free of inline tracking logic.
 */

import { trackEvent, type AnalyticsEventName } from '../../application/analytics/events';

const KNOWN_EVENTS: ReadonlySet<AnalyticsEventName> = new Set([
  'resume_download',
  'contact_submit',
  'github_click',
  'project_click',
  'blog_read',
]);

function isKnownEvent(value: string): value is AnalyticsEventName {
  return KNOWN_EVENTS.has(value as AnalyticsEventName);
}

function handleClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null;
  const trigger = target?.closest<HTMLElement>('[data-analytics-event]');
  if (!trigger) {
    return;
  }

  const eventName = trigger.dataset.analyticsEvent;
  if (!eventName || !isKnownEvent(eventName)) {
    return;
  }

  const label = trigger.dataset.analyticsLabel;
  trackEvent(eventName, label ? { label } : {});
}

document.addEventListener('click', handleClick, { passive: true });

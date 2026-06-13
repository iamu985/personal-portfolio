/**
 * Client-side analytics event tracking.
 *
 * Responsibility:
 * - Provide a typed, transport-agnostic API for recording custom engagement
 *   events. Uses the Cloudflare Web Analytics beacon when available and
 *   degrades silently otherwise.
 */

export type AnalyticsEventName =
  | 'resume_download'
  | 'contact_submit'
  | 'github_click'
  | 'project_click'
  | 'blog_read';

export interface AnalyticsEventPayload {
  readonly [key: string]: string | number | boolean;
}

interface CloudflareBeacon {
  trackEvent?: (name: string, payload?: AnalyticsEventPayload) => void;
}

interface AnalyticsWindow extends Window {
  __cfBeacon?: CloudflareBeacon;
}

// TODO: add unit tests for this logic (covered in tests/unit/analytics-events.test.ts)

/**
 * Record a custom analytics event. Safe to call in any environment; it no-ops
 * when no analytics transport is present (e.g. during SSR or local dev).
 */
export function trackEvent(
  name: AnalyticsEventName,
  payload: AnalyticsEventPayload = {},
): void {
  if (typeof window === 'undefined') {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;
  const beacon = analyticsWindow.__cfBeacon;

  if (beacon?.trackEvent) {
    beacon.trackEvent(name, payload);
    return;
  }

  // Fallback: dispatch a DOM event so other listeners (or tests) can observe.
  window.dispatchEvent(new CustomEvent('analytics:event', { detail: { name, payload } }));
}

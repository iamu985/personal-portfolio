/**
 * Unit tests for analytics event tracking.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { trackEvent } from '../../src/application/analytics/events';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('trackEvent', () => {
  it('no-ops when window is undefined (SSR)', () => {
    vi.stubGlobal('window', undefined);
    expect(() => trackEvent('resume_download')).not.toThrow();
  });

  it('uses the Cloudflare beacon when available', () => {
    const trackEventSpy = vi.fn();
    const fakeWindow = {
      __cfBeacon: { trackEvent: trackEventSpy },
      dispatchEvent: vi.fn(),
    };
    vi.stubGlobal('window', fakeWindow);

    trackEvent('github_click', { label: 'Proj' });

    expect(trackEventSpy).toHaveBeenCalledWith('github_click', { label: 'Proj' });
    expect(fakeWindow.dispatchEvent).not.toHaveBeenCalled();
  });

  it('falls back to a DOM CustomEvent when no beacon exists', () => {
    const dispatchSpy = vi.fn();
    vi.stubGlobal('window', { dispatchEvent: dispatchSpy });
    vi.stubGlobal(
      'CustomEvent',
      class {
        type: string;
        detail: unknown;
        constructor(type: string, init?: { detail: unknown }) {
          this.type = type;
          this.detail = init?.detail;
        }
      },
    );

    trackEvent('contact_submit');

    expect(dispatchSpy).toHaveBeenCalledTimes(1);
    const dispatched = dispatchSpy.mock.calls[0][0] as { type: string; detail: unknown };
    expect(dispatched.type).toBe('analytics:event');
    expect(dispatched.detail).toEqual({ name: 'contact_submit', payload: {} });
  });
});

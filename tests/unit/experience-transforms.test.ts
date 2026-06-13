/**
 * Unit tests for experience editor transforms.
 */

import { describe, it, expect } from 'vitest';
import {
  parseAchievements,
  formatAchievements,
  formatPeriodLabel,
} from '../../src/application/admin/experience-transforms';

describe('parseAchievements', () => {
  it('splits multi-line text into trimmed entries', () => {
    expect(parseAchievements('First\nSecond\nThird')).toEqual(['First', 'Second', 'Third']);
  });

  it('drops blank and whitespace-only lines', () => {
    expect(parseAchievements('First\n\n   \nSecond')).toEqual(['First', 'Second']);
  });

  it('returns an empty array for empty input', () => {
    expect(parseAchievements('')).toEqual([]);
  });
});

describe('formatAchievements', () => {
  it('joins entries with newlines', () => {
    expect(formatAchievements(['A', 'B'])).toBe('A\nB');
  });

  it('round-trips with parseAchievements', () => {
    const original = ['Led migration', 'Reduced latency'];
    expect(parseAchievements(formatAchievements(original))).toEqual(original);
  });
});

describe('formatPeriodLabel', () => {
  it('returns Present for null', () => {
    expect(formatPeriodLabel(null)).toBe('Present');
  });

  it('formats a valid date string', () => {
    expect(formatPeriodLabel('2023-04')).toMatch(/2023/);
  });

  it('returns the raw value for an unparseable string', () => {
    expect(formatPeriodLabel('not-a-date')).toBe('not-a-date');
  });
});

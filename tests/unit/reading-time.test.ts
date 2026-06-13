/**
 * Unit tests for reading time calculation.
 */

import { describe, it, expect } from 'vitest';
import { calculateReadingTime } from '../../src/application/reading-time';

describe('calculateReadingTime', () => {
  it('returns at least 1 minute for short content', () => {
    expect(calculateReadingTime('hello world').minutes).toBe(1);
  });

  it('strips code fences from the word count', () => {
    const withCode = '```\nconst a = 1;\nconst b = 2;\n```\nword';
    expect(calculateReadingTime(withCode).minutes).toBe(1);
  });

  it('scales with word count', () => {
    const words = Array.from({ length: 440 }, () => 'word').join(' ');
    expect(calculateReadingTime(words).minutes).toBe(2);
  });

  it('formats a human-readable label', () => {
    expect(calculateReadingTime('hello').label).toBe('1 min read');
  });
});

/**
 * Unit tests for site settings transforms.
 */

import { describe, it, expect } from 'vitest';
import {
  parseJsonValue,
  formatJsonValue,
} from '../../src/application/admin/settings-transforms';

describe('parseJsonValue', () => {
  it('parses valid JSON objects', () => {
    const result = parseJsonValue('{"status":"available"}');
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toEqual({ status: 'available' });
    }
  });

  it('rejects empty input', () => {
    const result = parseJsonValue('   ');
    expect(result).toEqual({ ok: false, error: 'Value cannot be empty' });
  });

  it('rejects invalid JSON syntax', () => {
    const result = parseJsonValue('{ not json');
    expect(result).toEqual({ ok: false, error: 'Invalid JSON syntax' });
  });
});

describe('formatJsonValue', () => {
  it('pretty-prints with two-space indentation', () => {
    expect(formatJsonValue({ a: 1 })).toBe('{\n  "a": 1\n}');
  });

  it('round-trips with parseJsonValue', () => {
    const value = { label: 'Available for Work', status: 'available' };
    const result = parseJsonValue(formatJsonValue(value));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toEqual(value);
    }
  });
});

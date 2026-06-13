/**
 * Pure transforms for the site settings editor.
 *
 * Responsibility:
 * - Safely parse/serialize the JSON `value` column of `site_settings`
 *   without leaking parse errors to the caller.
 */

import type { Json } from '../../infrastructure/supabase/database.types';

export interface JsonParseSuccess {
  readonly ok: true;
  readonly value: Json;
}

export interface JsonParseFailure {
  readonly ok: false;
  readonly error: string;
}

export type JsonParseResult = JsonParseSuccess | JsonParseFailure;

// TODO: add unit tests for this logic (covered in tests/unit/settings-transforms.test.ts)

/**
 * Parse a raw textarea string into JSON, returning a discriminated result
 * instead of throwing so the UI can render a friendly error.
 */
export function parseJsonValue(rawText: string): JsonParseResult {
  const trimmed = rawText.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: 'Value cannot be empty' };
  }
  try {
    return { ok: true, value: JSON.parse(trimmed) as Json };
  } catch {
    return { ok: false, error: 'Invalid JSON syntax' };
  }
}

/**
 * Pretty-print a JSON value for editing in a textarea.
 */
export function formatJsonValue(value: Json): string {
  return JSON.stringify(value, null, 2);
}

/**
 * Pure transforms for experience editor data.
 *
 * Responsibility:
 * - Convert between the textarea representation (one achievement per line)
 *   and the `string[]` column used by the `experience` table.
 */

// TODO: add unit tests for this logic (covered in tests/unit/experience-transforms.test.ts)

/**
 * Split a multi-line textarea value into a trimmed, non-empty achievements list.
 */
export function parseAchievements(rawText: string): string[] {
  return rawText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

/**
 * Join an achievements list back into a textarea value (one per line).
 */
export function formatAchievements(achievements: readonly string[]): string {
  return achievements.join('\n');
}

/**
 * Format an ISO-like date string (YYYY-MM or YYYY-MM-DD) into a human label.
 * Returns "Present" when the value is null/empty.
 */
export function formatPeriodLabel(value: string | null): string {
  if (!value) {
    return 'Present';
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }
  return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}

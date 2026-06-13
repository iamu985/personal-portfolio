/**
 * Experience domain entities.
 *
 * Responsibility:
 * - Model professional experience entries shown on the timeline and resume.
 */

export interface ExperienceEntry {
  readonly company: string;
  readonly position: string;
  readonly startDate: string;
  readonly endDate: string | null;
  readonly achievements: readonly string[];
}

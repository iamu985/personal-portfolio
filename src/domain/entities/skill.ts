/**
 * Skill domain entities.
 *
 * Responsibility:
 * - Model the technology ecosystem grouped by category for the skills section.
 */

export type SkillCategoryId =
  | 'backend'
  | 'frontend'
  | 'databases'
  | 'cloud'
  | 'devops'
  | 'automation'
  | 'ai';

export interface Skill {
  readonly name: string;
  readonly description: string;
}

export interface SkillCategory {
  readonly id: SkillCategoryId;
  readonly label: string;
  readonly skills: readonly Skill[];
}

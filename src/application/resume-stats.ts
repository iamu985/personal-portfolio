/**
 * Hero statistics derivation.
 *
 * Responsibility:
 * - Derive the business card statistics from Supabase resume data so the
 *   hero, resume page, and PDF stay consistent.
 */

import type { ProfileStat } from '../domain/entities/profile';
import type { ResumeData } from '../infrastructure/supabase/resume-repository';

function calculateYearsOfExperience(experience: ResumeData['experience']): number {
  if (experience.length === 0) {
    return 0;
  }
  const earliestStart = experience
    .map((entry) => new Date(entry.start_date).valueOf())
    .reduce((earliest, current) => Math.min(earliest, current));
  const millisecondsPerYear = 1000 * 60 * 60 * 24 * 365.25;
  return Math.floor((Date.now() - earliestStart) / millisecondsPerYear);
}

// TODO: add unit tests for this logic
export function deriveHeroStats(resumeData: ResumeData): ProfileStat[] {
  const yearsExperience = calculateYearsOfExperience(resumeData.experience);
  const technologyCount = resumeData.skills.length;
  const certificationCount = resumeData.certifications.length;
  const location = resumeData.profile?.location.split(',')[0] ?? '—';

  return [
    { label: 'Years Experience', value: `${yearsExperience}+`, icon: 'briefcase' },
    { label: 'Companies', value: `${resumeData.experience.length}`, icon: 'rocket' },
    { label: 'Technologies', value: `${technologyCount}+`, icon: 'layers' },
    { label: 'Certifications', value: `${certificationCount}`, icon: 'award' },
    { label: 'Location', value: location, icon: 'map-pin' },
  ];
}

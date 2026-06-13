/**
 * Resume data repository.
 *
 * Responsibility:
 * - Fetch profile, experience, education, skills, certifications, and social
 *   links from Supabase for the resume page and hero statistics.
 */

import type { TypedSupabaseClient } from './client';
import type { Tables } from './database.types';

export interface ResumeData {
  readonly profile: Tables<'profiles'> | null;
  readonly experience: readonly Tables<'experience'>[];
  readonly education: readonly Tables<'education'>[];
  readonly skills: readonly Tables<'skills'>[];
  readonly certifications: readonly Tables<'certifications'>[];
  readonly socialLinks: readonly Tables<'social_links'>[];
  readonly currentResumeFile: Tables<'resume_files'> | null;
}

// TODO: add unit tests for this logic
export async function fetchResumeData(client: TypedSupabaseClient): Promise<ResumeData> {
  const [profileResult, experienceResult, educationResult, skillsResult, certsResult, socialResult, resumeFileResult] =
    await Promise.all([
      client.from('profiles').select('*').limit(1).maybeSingle(),
      client.from('experience').select('*').order('sort_order'),
      client.from('education').select('*').order('start_year', { ascending: false }),
      client.from('skills').select('*').order('sort_order'),
      client.from('certifications').select('*').order('issued_date', { ascending: false }),
      client.from('social_links').select('*').order('sort_order'),
      client.from('resume_files').select('*').eq('is_current', true).limit(1).maybeSingle(),
    ]);

  const firstError =
    profileResult.error ??
    experienceResult.error ??
    educationResult.error ??
    skillsResult.error ??
    certsResult.error ??
    socialResult.error ??
    resumeFileResult.error;

  if (firstError) {
    throw new Error(`Failed to fetch resume data: ${firstError.message}`);
  }

  return {
    profile: profileResult.data,
    experience: experienceResult.data ?? [],
    education: educationResult.data ?? [],
    skills: skillsResult.data ?? [],
    certifications: certsResult.data ?? [],
    socialLinks: socialResult.data ?? [],
    currentResumeFile: resumeFileResult.data,
  };
}

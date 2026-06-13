/**
 * Profile domain entities.
 *
 * Responsibility:
 * - Model the developer identity displayed on the business card and across the site.
 */

export type AvailabilityStatus = 'available' | 'open-to-opportunities' | 'unavailable';

export interface SocialLink {
  readonly platform: 'github' | 'linkedin' | 'email' | 'twitter' | 'website';
  readonly label: string;
  readonly url: string;
}

export interface ProfileStat {
  readonly label: string;
  readonly value: string;
  readonly icon: 'briefcase' | 'rocket' | 'layers' | 'award' | 'map-pin';
}

export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly tagline: string;
  readonly status: AvailabilityStatus;
  readonly statusLabel: string;
  readonly location: string;
  readonly email: string;
  readonly avatarUrl: string;
  readonly resumeUrl: string;
  readonly socialLinks: readonly SocialLink[];
  readonly stats: readonly ProfileStat[];
}

/**
 * Inline SVG icons for stat panels.
 *
 * Responsibility:
 * - Render a small, dependency-free icon set used by the business card statistics.
 */

import type { ProfileStat } from '../../../domain/entities/profile';

interface StatIconProps {
  readonly icon: ProfileStat['icon'];
}

const ICON_PATHS: Record<ProfileStat['icon'], string> = {
  briefcase:
    'M10 2h4a2 2 0 0 1 2 2v2h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4V4a2 2 0 0 1 2-2zm0 4h4V4h-4v2z',
  rocket:
    'M12 2c4 1.5 7 5.5 7 10l-3 3h-2l-2 5-2-5H8l-3-3c0-4.5 3-8.5 7-10zm0 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  layers:
    'M12 2 2 8l10 6 10-6-10-6zm-10 10 10 6 10-6M2 16l10 6 10-6',
  award:
    'M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm-4 13-2 7 6-3 6 3-2-7',
  'map-pin':
    'M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
};

export function StatIcon({ icon }: StatIconProps): React.ReactElement {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[icon]} />
    </svg>
  );
}

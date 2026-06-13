/**
 * Business card back face.
 *
 * Responsibility:
 * - Render the physical-business-card style reverse side with QR code,
 *   social links, resume download, and contact action.
 */

import type { Profile } from '../../../domain/entities/profile';

interface CardBackProps {
  readonly profile: Profile;
  readonly siteUrl: string;
}

function QrPlaceholder({ siteUrl }: { readonly siteUrl: string }): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid h-24 w-24 grid-cols-7 gap-1 rounded-xl border border-white/10 bg-white/5 p-2.5 sm:h-28 sm:w-28 sm:p-3">
        {Array.from({ length: 49 }, (_, cellIndex) => (
          <span
            key={cellIndex}
            className={`rounded-[2px] ${
              (cellIndex * 31 + 7) % 5 < 2 ? 'bg-text-primary/80' : 'bg-transparent'
            }`}
          />
        ))}
      </div>
      <p className="max-w-full break-all px-2 text-center text-xs text-text-muted">
        {siteUrl.replace(/^https?:\/\//, '')}
      </p>
    </div>
  );
}

function SocialIcon({ platform }: { readonly platform: string }): React.ReactElement {
  const iconPaths: Record<string, string> = {
    github:
      'M12 2A10 10 0 0 0 2 12c0 4.4 2.9 8.2 6.8 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 22 12 10 10 0 0 0 12 2z',
    linkedin:
      'M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM2 9h4v12H2V9zm7 0h4v1.8c.6-1 1.9-2 3.8-2 3.4 0 4.2 2 4.2 5.2V21h-4v-6.2c0-1.6-.4-2.8-1.8-2.8-1.5 0-2.2 1.1-2.2 2.8V21H9V9z',
    email:
      'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7L4 7v10h16V7l-8 5z',
  };
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d={iconPaths[platform] ?? iconPaths['email']} />
    </svg>
  );
}

export function CardBack({ profile, siteUrl }: CardBackProps): React.ReactElement {
  return (
    <div className="flex h-full flex-col items-center justify-start gap-6 overflow-y-auto p-5 sm:justify-center sm:gap-8 sm:p-8 md:p-12">
      <div className="text-center">
        <p className="font-display text-2xl font-bold text-balance text-text-primary md:text-3xl">
          {profile.name}
        </p>
        <p className="accent-gradient-text mt-1 text-sm font-semibold text-balance">{profile.title}</p>
      </div>

      <QrPlaceholder siteUrl={siteUrl} />

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {profile.socialLinks.map((link) => (
          <a
            key={link.platform}
            href={link.url}
            aria-label={link.label}
            target={link.platform === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-text-secondary transition-colors hover:border-white/25 hover:text-text-primary"
          >
            <SocialIcon platform={link.platform} />
          </a>
        ))}
      </div>

      <div className="flex w-full flex-col justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row sm:gap-4">
        <a
          href={profile.resumeUrl}
          className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-text-primary transition-colors hover:bg-white/10"
        >
          Download Resume
        </a>
        <a
          href="/#contact"
          className="accent-gradient-bg rounded-xl px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-transform hover:scale-105"
        >
          Get in Touch
        </a>
      </div>
    </div>
  );
}

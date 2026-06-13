/**
 * Business card front face.
 *
 * Responsibility:
 * - Render the three-column identity layout (avatar/status, hero content, statistics)
 *   and the integrated tab navigation.
 */

import type { Profile } from '../../../domain/entities/profile';
import type { NavigationItem } from '../../../domain/entities/navigation';
import { StatIcon } from './StatIcon';

interface CardFrontProps {
  readonly profile: Profile;
  readonly navigationItems: readonly NavigationItem[];
  readonly activeNavigationId: string;
}

function AvatarColumn({ profile }: { readonly profile: Profile }): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-4 md:gap-5">
      <div className="avatar-ring relative rounded-full p-[3px]">
        <img
          src={profile.avatarUrl}
          alt={`${profile.name} profile photo`}
          width={144}
          height={144}
          loading="eager"
          className="h-24 w-24 rounded-full border border-white/10 object-cover sm:h-28 sm:w-28 md:h-36 md:w-36"
        />
      </div>
      <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-text-secondary sm:px-4 sm:text-sm">
        <span className="animate-pulse-dot h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
        {profile.statusLabel}
      </span>
    </div>
  );
}

function HeroColumn({ profile }: { readonly profile: Profile }): React.ReactElement {
  return (
    <div className="flex flex-col items-center gap-4 text-center sm:gap-5">
      <h1 className="max-w-4xl font-display text-4xl font-bold tracking-tight text-balance text-text-primary sm:text-5xl md:text-6xl xl:text-7xl">
        {profile.name}
      </h1>
      <p className="accent-gradient-text max-w-3xl font-display text-lg font-semibold text-balance sm:text-xl md:text-2xl">
        {profile.title}
      </p>
      <p className="max-w-md text-base text-balance text-text-muted sm:text-lg">{profile.tagline}</p>
      <div className="mt-2 flex w-full flex-col justify-center gap-3 min-[420px]:w-auto min-[420px]:flex-row sm:gap-4">
        <a
          href="/projects"
          className="accent-gradient-bg rounded-xl px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-transform hover:scale-105"
        >
          View Projects
        </a>
        <a
          href={profile.resumeUrl}
          className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-text-primary transition-colors hover:bg-white/10"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}

function StatsColumn({ profile }: { readonly profile: Profile }): React.ReactElement {
  return (
    <div className="grid w-full grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-1">
      {profile.stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/4 px-4 py-3 backdrop-blur-sm"
        >
          <span className="text-accent-cyan">
            <StatIcon icon={stat.icon} />
          </span>
          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-text-primary">{stat.value}</p>
            <p className="text-xs text-text-muted">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CardNavigation({
  navigationItems,
  activeNavigationId,
}: {
  readonly navigationItems: readonly NavigationItem[];
  readonly activeNavigationId: string;
}): React.ReactElement {
  return (
    <nav
      aria-label="Card navigation"
      className="mt-8 grid grid-cols-2 gap-1 border-t border-white/8 pt-5 min-[520px]:flex min-[520px]:flex-wrap min-[520px]:justify-center"
    >
      {navigationItems.map((item) => {
        const isActive = item.id === activeNavigationId;
        return (
          <a
            key={item.id}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`relative rounded-lg px-3 py-2 text-center text-sm font-medium transition-colors sm:px-4 ${
              isActive ? 'text-text-primary' : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            {item.label}
            {isActive && (
              <span
                aria-hidden="true"
                className="accent-gradient-bg absolute inset-x-3 -bottom-px h-0.5 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"
              />
            )}
          </a>
        );
      })}
    </nav>
  );
}

export function CardFront({
  profile,
  navigationItems,
  activeNavigationId,
}: CardFrontProps): React.ReactElement {
  return (
    <div className="flex h-full flex-col justify-start gap-7 overflow-y-auto p-5 sm:p-8 md:p-10 lg:justify-between lg:gap-0 lg:overflow-visible xl:p-12">
      <div className="grid items-start gap-7 md:gap-10 lg:grid-cols-[1fr_2fr_1fr] lg:items-center">
        <AvatarColumn profile={profile} />
        <HeroColumn profile={profile} />
        <StatsColumn profile={profile} />
      </div>
      <CardNavigation navigationItems={navigationItems} activeNavigationId={activeNavigationId} />
    </div>
  );
}

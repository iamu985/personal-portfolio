/**
 * Interactive 3D business card island.
 *
 * Responsibility:
 * - Orchestrate tilt, float, glare, and flip animations around the card faces.
 */

import { useState, useCallback } from 'react';
import { motion, useReducedMotion, useMotionTemplate } from 'framer-motion';
import type { Profile } from '../../../domain/entities/profile';
import type { NavigationItem } from '../../../domain/entities/navigation';
import { useCardTilt } from './use-card-tilt';
import { CardFront } from './CardFront';
import { CardBack } from './CardBack';

const FLIP_SPRING = { type: 'spring', stiffness: 120, damping: 16, duration: 0.6 } as const;

export interface BusinessCardProps {
  readonly profile: Profile;
  readonly navigationItems: readonly NavigationItem[];
  readonly activeNavigationId: string;
  readonly siteUrl: string;
}

function FlipButton({
  isFlipped,
  onFlip,
}: {
  readonly isFlipped: boolean;
  readonly onFlip: () => void;
}): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onFlip}
      aria-label={isFlipped ? 'Show card front' : 'Show card back'}
      className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-text-muted backdrop-blur-sm transition-colors hover:border-white/25 hover:text-text-primary"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M21 12a9 9 0 1 1-3-6.7" />
        <path d="M21 3v5h-5" />
      </svg>
    </button>
  );
}

// TODO: add unit tests for this logic
export function BusinessCard({
  profile,
  navigationItems,
  activeNavigationId,
  siteUrl,
}: BusinessCardProps): React.ReactElement {
  const [isFlipped, setIsFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { rotateX, rotateY, glareX, glareY, containerRef, handlePointerMove, handlePointerLeave } =
    useCardTilt();

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.08), transparent 55%)`;

  const handleFlip = useCallback((): void => {
    setIsFlipped((previous) => !previous);
  }, []);

  return (
    <div
      ref={containerRef}
      onPointerMove={prefersReducedMotion ? undefined : handlePointerMove}
      onPointerLeave={prefersReducedMotion ? undefined : handlePointerLeave}
      style={{ perspective: 2000 }}
      className={prefersReducedMotion ? '' : 'animate-float'}
    >
      <motion.div
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : FLIP_SPRING}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-[calc(100dvh-2rem)] min-h-[720px] w-full max-h-[980px] lg:aspect-2/1 lg:h-auto lg:min-h-0 lg:max-h-none"
        >
          {/* Front face */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="glass-panel absolute inset-0 overflow-hidden rounded-3xl shadow-[0_24px_80px_rgba(2,6,23,0.7)]"
            aria-hidden={isFlipped}
          >
            <motion.div
              aria-hidden="true"
              style={{ background: glareBackground }}
              className="pointer-events-none absolute inset-0 z-10"
            />
            <FlipButton isFlipped={isFlipped} onFlip={handleFlip} />
            <CardFront
              profile={profile}
              navigationItems={navigationItems}
              activeNavigationId={activeNavigationId}
            />
          </div>

          {/* Back face */}
          <div
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            className={`glass-panel absolute inset-0 overflow-hidden rounded-3xl shadow-[0_24px_80px_rgba(2,6,23,0.7)] ${
              isFlipped ? 'glass-panel-flipped' : ''
            }`}
            aria-hidden={!isFlipped}
          >
            <FlipButton isFlipped={isFlipped} onFlip={handleFlip} />
            <CardBack profile={profile} siteUrl={siteUrl} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

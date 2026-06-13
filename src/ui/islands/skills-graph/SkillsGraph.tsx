/**
 * Interactive skills constellation island.
 *
 * Responsibility:
 * - Render category nodes orbiting a central hub with hover descriptions,
 *   layered on top of the static categorized list for usability.
 */

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { SkillCategory } from '../../../domain/entities/skill';

const ORBIT_RADIUS_PERCENT = 38;
const CATEGORY_COLORS: readonly string[] = [
  '#3b82f6',
  '#8b5cf6',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#06b6d4',
  '#3b82f6',
];

export interface SkillsGraphProps {
  readonly categories: readonly SkillCategory[];
}

interface NodePosition {
  readonly left: string;
  readonly top: string;
}

function calculateNodePosition(index: number, total: number): NodePosition {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const left = 50 + Math.cos(angle) * ORBIT_RADIUS_PERCENT;
  const top = 50 + Math.sin(angle) * ORBIT_RADIUS_PERCENT;
  return { left: `${left}%`, top: `${top}%` };
}

// TODO: add unit tests for this logic
export function SkillsGraph({ categories }: SkillsGraphProps): React.ReactElement {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const activeCategory = categories.find((category) => category.id === activeCategoryId) ?? null;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[min(100%,22rem)] sm:max-w-md lg:max-w-xl">
      {/* Orbit ring */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"
      />

      {/* Central hub */}
      <div className="glass-panel absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-2xl px-3 py-3 text-center sm:px-5 sm:py-4">
        <p className="font-display text-xs font-bold text-text-primary sm:text-sm md:text-base">
          My Technology
          <br />
          Ecosystem
        </p>
      </div>

      {/* Category nodes */}
      <motion.div
        className="absolute inset-0"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      >
        {categories.map((category, index) => {
          const position = calculateNodePosition(index, categories.length);
          const color = CATEGORY_COLORS[index % CATEGORY_COLORS.length];
          return (
            <motion.button
              key={category.id}
              type="button"
              onMouseEnter={() => setActiveCategoryId(category.id)}
              onFocus={() => setActiveCategoryId(category.id)}
              onMouseLeave={() => setActiveCategoryId(null)}
              onBlur={() => setActiveCategoryId(null)}
              style={{ left: position.left, top: position.top }}
              animate={prefersReducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
              className="glass-panel absolute max-w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl px-2 py-1.5 text-center text-[0.65rem] font-semibold leading-tight text-text-primary transition-shadow hover:shadow-[0_0_24px_rgba(59,130,246,0.35)] sm:max-w-none sm:px-3 sm:py-2 sm:text-xs md:text-sm"
              aria-expanded={activeCategoryId === category.id}
            >
              <span style={{ color }}>●</span> {category.label}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Hover detail panel */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-4 z-20 flex justify-center">
        {activeCategory && (
          <div className="glass-panel max-w-sm rounded-xl p-4 text-center">
            <p className="font-display text-sm font-bold text-text-primary">
              {activeCategory.label}
            </p>
            <p className="mt-1 text-xs text-text-muted">
              {activeCategory.skills.map((skill) => skill.name).join(' · ')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

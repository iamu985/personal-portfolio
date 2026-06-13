/**
 * Mouse-driven 3D tilt hook.
 *
 * Responsibility:
 * - Translate pointer position into spring-smoothed rotateX/rotateY motion values (±10°).
 */

import { useRef, useCallback } from 'react';
import { useMotionValue, useSpring, type MotionValue } from 'framer-motion';

const MAX_TILT_DEGREES = 10;
const SPRING_CONFIG = { stiffness: 150, damping: 20, mass: 0.5 };

export interface CardTilt {
  readonly rotateX: MotionValue<number>;
  readonly rotateY: MotionValue<number>;
  readonly glareX: MotionValue<number>;
  readonly glareY: MotionValue<number>;
  readonly containerRef: React.RefObject<HTMLDivElement | null>;
  readonly handlePointerMove: (event: React.PointerEvent<HTMLDivElement>) => void;
  readonly handlePointerLeave: () => void;
}

// TODO: add unit tests for this logic
export function useCardTilt(): CardTilt {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>): void => {
      const container = containerRef.current;
      if (!container || event.pointerType !== 'mouse') {
        return;
      }
      const bounds = container.getBoundingClientRect();
      const relativeX = (event.clientX - bounds.left) / bounds.width;
      const relativeY = (event.clientY - bounds.top) / bounds.height;
      rawRotateY.set((relativeX - 0.5) * 2 * MAX_TILT_DEGREES);
      rawRotateX.set(-(relativeY - 0.5) * 2 * MAX_TILT_DEGREES);
      glareX.set(relativeX * 100);
      glareY.set(relativeY * 100);
    },
    [rawRotateX, rawRotateY, glareX, glareY],
  );

  const handlePointerLeave = useCallback((): void => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  }, [rawRotateX, rawRotateY, glareX, glareY]);

  return { rotateX, rotateY, glareX, glareY, containerRef, handlePointerMove, handlePointerLeave };
}

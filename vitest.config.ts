/**
 * Vitest configuration.
 *
 * Responsibility:
 * - Run framework-agnostic unit tests for pure application logic.
 */

import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
    globals: false,
  },
});

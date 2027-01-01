import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

export default defineConfig({
  ...baseConfig,
  // Security CI checks the highest-value responsive, keyboard, theme/contrast,
  // and public MCQ interaction paths. Priority 4 still runs every browser spec.
  testMatch: [
    '**/grade11-english-contrast.spec.ts',
    '**/priority4-quality.spec.ts',
    '**/published-mcqs.spec.ts',
    '**/admin-portal-stitch.spec.ts',
    '**/real-site-responsive.spec.ts',
    '**/redesign-learning.spec.ts',
  ],
  grep: /(?:responsive|keyboard|contrast|dark[ -]theme|themes|WCAG|MCQ|content coverage|Escape|layouts fit phone|visible keyboard focus)/i,
});

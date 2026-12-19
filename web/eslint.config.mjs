import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  {
    ignores: ['.open-next/**', '.wrangler/**', 'artifacts/**', 'playwright-report/**', 'test-results/**'],
  },
  ...nextCoreWebVitals,
  {
    // These React Compiler diagnostics were not enforced by the previous
    // Next.js toolchain and currently flag established effect-driven UI state.
    // Keep the existing Next and hooks correctness checks while migration is
    // evaluated separately from this framework security update.
    rules: {
      'react-hooks/immutability': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/set-state-in-render': 'off',
    },
    linterOptions: { reportUnusedDisableDirectives: 'off' },
  },
];

export default config;

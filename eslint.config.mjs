import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextVitals,
  {
    // ESLint 9 varsler om ubrukte eslint-disable-linjer. Det gjorde ikke `next lint`.
    linterOptions: { reportUnusedDisableDirectives: 'off' },
    rules: {
      // Ny regel i eslint-config-next 16. Komponentene leser blant annet
      // prefers-reduced-motion i useEffect, og det er gjort med vilje.
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  { ignores: ['.next/**', 'out/**', 'next-env.d.ts'] },
];

export default eslintConfig;

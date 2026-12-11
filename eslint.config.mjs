import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import systomic from 'systomic';
import recommended from 'systomic/configs/recommended.json' with { type: 'json' };
import suggestions from 'systomic/configs/suggestions.json' with { type: 'json' };

const classAttributes = ['className', 'class', 'class:list'];

const systomicRules = Object.fromEntries(
  Object.entries({ ...recommended.rules, ...suggestions.rules }).map(
    ([name, severity]) => {
      const schema = systomic.rules[name.replace('systomic/', '')].meta.schema;
      const options = Array.isArray(schema) ? schema[0] : schema;
      return [
        name,
        options?.properties?.attributes
          ? [severity, { attributes: classAttributes }]
          : severity,
      ];
    }
  )
);

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    files: ['src/**/*.{astro,js,jsx,ts,tsx}'],
    plugins: { systomic },
    settings: {
      systomic: {
        alias: { '@/': 'src/' },
        packages: [],
        stylesheets: ['src/styles/*.css'],
      },
    },
    rules: systomicRules,
  },
  {
    ignores: [
      'dist/',
      'node_modules/',
      '.astro/',
      '.agents/',
      '.claude/',
      '.hallmark/',
    ],
  },
];

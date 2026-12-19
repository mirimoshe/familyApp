// https://docs.expo.dev/guides/using-eslint/
// Rules that a machine can check from docs/code-style.md
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    ignores: ['dist/*', '.expo/*'],
  },
  {
    rules: {
      // Early returns: no `else` after a `return` (code-style §4)
      'no-else-return': ['error', { allowElseIf: false }],
      // No nesting deeper than 3 levels (code-style §4)
      'max-depth': ['error', 3],
      // No `any` — use `unknown` and narrow it (code-style §7)
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    // Screens never talk to Supabase directly — only through src/api (code-style §3)
    files: ['src/app/**', 'src/components/**', 'src/hooks/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@supabase/supabase-js',
              message: 'Database access goes through src/api (docs/code-style.md §3).',
            },
            {
              name: '@/lib/supabase',
              message: 'Database access goes through src/api (docs/code-style.md §3).',
            },
          ],
        },
      ],
    },
  },
]);

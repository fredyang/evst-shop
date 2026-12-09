import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'eslint/config';
import evst from '@evst/eslint-plugin';
import tseslint from 'typescript-eslint';

const tsconfigRootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig([
  {
    ignores: ['dist/**', 'coverage/**', 'src/**/*.spec.ts'],
  },
  {
    files: ['src/**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: './tsconfig.app.json',
        tsconfigRootDir,
      },
    },
    extends: [evst.configs['evst-ngrx']],
  },
]);

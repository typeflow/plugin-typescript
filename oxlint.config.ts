import base from '@typeflowjs/lint-config/oxlint';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [base],
  ignorePatterns: [
    '**/node_modules/**',
    'dist/**',
    'test/ts-app/app-esm.js',
    'test/ts-app/app-cjs.cjs',
    'test/vite-app/out/**',
    'examples/typescript/app.js',
  ],
});

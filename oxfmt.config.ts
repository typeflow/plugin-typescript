import base from '@typeflowjs/lint-config/oxfmt';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...base,
  ignorePatterns: [
    '**/node_modules/**',
    'dist/**',
    'test/ts-app/app-esm.js',
    'test/ts-app/app-cjs.cjs',
    'test/vite-app/out/**',
    'examples/typescript/app.js',
  ],
});

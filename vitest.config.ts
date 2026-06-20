import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['html', 'lcov', 'text', 'text-summary'],
      reportsDirectory: './coverage',
      exclude: ['src/**/*.html', 'src/app/app.routes.ts', '**/*.json', 'src/main.ts', '**/*.model.ts'],
      thresholds: {
        branches: 80,
        functions: 80,
        lines: 80,
        statements: 80,
      },
    },
  },
});

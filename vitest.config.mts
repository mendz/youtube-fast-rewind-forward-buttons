import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.{spec,test}.ts'],
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    restoreMocks: true,
    mockReset: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: [
        'src/**/__utils__/**',
        'src/options/**',
        'src/**/*.d.ts',
        'src/**/*.{spec,test}.ts',
      ],
      reporter: ['text', 'html', 'json-summary', 'json'],
      thresholds: { branches: 60, functions: 60, lines: 60, statements: 60 },
    },
  },
});

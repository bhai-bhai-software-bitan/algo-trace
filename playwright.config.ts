import { defineConfig, devices } from '@playwright/test';

const port = 3011;
const staticExport = process.env.TEST_STATIC === '1';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: false,
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: staticExport
      ? `python3 -m http.server ${port} --bind 127.0.0.1 --directory out`
      : `pnpm exec next dev -p ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});

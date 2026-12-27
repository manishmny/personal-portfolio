import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
const chrome =
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
  (existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined);
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:4174",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          ...(chrome ? { executablePath: chrome } : {}),
          args: ["--no-sandbox"],
        },
      },
    },
  ],
  webServer: {
    command:
      "pnpm exec vite build --outDir /tmp/manish-portfolio-e2e --emptyOutDir && pnpm preview --outDir /tmp/manish-portfolio-e2e --port 4174 --strictPort",
    url: "http://127.0.0.1:4174",
    reuseExistingServer: false,
    timeout: 120000,
    env: {
      VITE_FORMSPREE_ENDPOINT: "https://formspree.io/f/automated-test",
      VITE_SITE_INDEXABLE: "false",
    },
  },
});

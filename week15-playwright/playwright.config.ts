import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",

  // Run tests in parallel
  fullyParallel: true,

  // Fail if test.only is accidentally committed to CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI
  retries: process.env.CI ? 2 : 0,

  // Number of workers
  workers: process.env.CI ? 1 : 4,

  // Test report
  reporter: "html",

  // Shared settings for all tests
  use: {
    baseURL: "https://api.practicesoftwaretesting.com",
    trace: "on-first-retry"
  },

  // Use Chromium only
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});

import { defineConfig, devices } from "@playwright/test";

const port = 4599;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 3,
  reporter: "list",
  // Set BROWSER_CHANNEL=chrome to use the Chrome already on this computer.
  use: { baseURL: `http://localhost:${port}`, channel: process.env.BROWSER_CHANNEL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: process.env.BROWSER_CHANNEL } },
    { name: "phone", use: { ...devices["Pixel 7"], channel: process.env.BROWSER_CHANNEL } },
  ],
  webServer: {
    command: `npm run start -- -p ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
  },
});

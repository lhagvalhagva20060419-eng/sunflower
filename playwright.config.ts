import { defineConfig, devices } from "@playwright/test";

const crossBrowser = process.env.SUNFLOWER_CROSS_BROWSER === "1";
const hardware = process.env.SUNFLOWER_QA_HARDWARE === "1";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  timeout: 50_000,
  expect: { timeout: 10_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: process.env.CI ? "retain-on-failure" : "off",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "Chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: hardware
            ? ["--use-gl=angle", "--use-angle=gl"]
            : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
        },
      },
    },
    ...(crossBrowser
      ? [
          {
            name: "Firefox",
            testMatch: "**/cross-browser.spec.ts",
            use: { ...devices["Desktop Firefox"] },
          },
          {
            name: "WebKit",
            testMatch: "**/cross-browser.spec.ts",
            use: { ...devices["Desktop Safari"] },
          },
        ]
      : []),
  ],
  webServer: {
    command: "npm run build && npm run preview",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});

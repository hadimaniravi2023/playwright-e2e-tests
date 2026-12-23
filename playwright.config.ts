import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
// Load the environment used by this project.
//dotenv.config({ path: path.resolve(__dirname, '.env') }); //Not Working existing code
dotenv.config({ path: path.resolve(__dirname, "tests-examples", ".env") });



/**
 * See https://playwright.dev/docs/test-configuration.
 */

console.log('Hello from Config file');

//Commented blow line before  143. Handling Environment Specific Data and added new for 143. Handling Environment Specific Data
//export default defineConfig({
export const baseConfig = defineConfig({
  testDir: "./tests",
/*gobalTimeout: 10_000,*/
 //globalTimeout: 60_000,
 globalTimeout: 3 * 60 * 60 * 1000, //- 3 hours

  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */

/* Global Setup to Delete Allure Results */
//globalSetup: require.resolve("./tests/helpers/global-setup.ts"),
globalSetup: require.resolve(`./tests/helpers/global-setup.ts`),
//Tear down 133 for Global Teardown
globalTeardown: require.resolve(`./tests/helpers/global-teardown.ts`),

  /* Configure level Assert timeout*/
expect: {timeout: 10_000},

  //reporter: 'html',
  reporter: [
    [
      "html",
      {
        Open: "never",
      },
    ],
    [
      "allure-playwright",
      {
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          name: "TEST",
          appName: "CURA",
          Release: "Release 1.1",
          nodeversion: process.version,
        },
      },
    ],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    ignoreHTTPSErrors: true,
    navigationTimeout: 30_000,
    
    screenshot: "on"
    //screenshot: "only-on-failure",
   
    //later required for uncomment
  //video: "retain-on-failure",
  //actionTimeout: 10_000
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { 
        //comment Below line for to run the test in maximized window and Below Viewreport and LaunchOptions are required for to run the test in maximized window
        //...devices["Desktop Chrome"],
        viewport: null,
        launchOptions: {
          args: ["--start-maximized"],
        },
       },

    },

    // {
    //   name: "firefox",
    //   use: { ...devices["Desktop Firefox"] },
    // }, 

    //  {
    //   name: "webkit",
    //   use: { ...devices["Desktop Safari"], ignoreHTTPSErrors: true },
    // }, 

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },

    //Mobile Device Testing
    {
      name: 'Galaxy A55',
      use: {...devices["Galaxy A55"]}
    }
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

export default baseConfig;

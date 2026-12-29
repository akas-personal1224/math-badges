// Settings for the automated tests.
const { defineConfig } = require("@playwright/test");

// The smoke test sets LIVE_URL to the real website address.
// Every other run tests the files in the site folder.
const liveUrl = process.env.LIVE_URL;

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 60000,
  retries: liveUrl ? 2 : 0, // a new deployment can take a moment to appear
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: liveUrl || "http://localhost:4173/",
    viewport: { width: 1024, height: 768 }, // tablet, on its side
    screenshot: "only-on-failure",
  },
  webServer: liveUrl ? undefined : {
    command: "python3 -m http.server 4173 --directory site",
    url: "http://localhost:4173/",
  },
});

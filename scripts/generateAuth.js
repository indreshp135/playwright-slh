import { chromium } from "@playwright/test";

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://course-assistant.slh.ucsd.edu");
  await page.waitForTimeout(60000); // Wait for 60 seconds to allow manual login

  await context.storageState({ path: "auth.json" });

  await browser.close();
})();

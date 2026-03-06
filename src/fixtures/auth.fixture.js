const { createBrowserContext } = require('@playwright/test');

/**
 * Custom fixture: authenticated user context
 * Pre-logs in a user before tests run
 */
export const authenticatedContext = async ({ browser }, use) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  // Navigate and login
  await page.goto(process.env.BASE_URL || '');
  await page.fill('input[name="username"]', process.env.USERNAME || '');
  await page.fill('input[name="password"]', process.env.PASSWORD || '');
  await page.click('button[type="submit"]');
  await page.waitForLoadState('networkidle');

  await use(context);
  await context.close();
};

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const HomePage = require('../pages/homePage');
const { logger } = require('../utils');
const { assertions, waits } = require('../helpers');

test.describe('Login flow', () => {
  test('should login with provided credentials', async ({ page }) => {
    logger.info('Starting login test');

    const login = new LoginPage(page);
    const home = new HomePage(page);

    await login.goto();
    logger.info('Navigated to login page');

    // credentials are read from environment variables by default
    await login.login();
    logger.info('Login action completed');

    // adjust selector/assert depending on your app's post-login behavior
    await expect(page).toHaveURL(/dashboard|home|welcome/);
    await home.isLoaded();

    logger.info('Login test passed');
  });
});

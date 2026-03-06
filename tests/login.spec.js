const { test, expect } = require('@playwright/test');
const LoginPage = require('../src/pages/loginPage');
const HomePage = require('../src/pages/homePage');

test.describe('Login flow', () => {
  test('should login with provided credentials', async ({ page }) => {
    const login = new LoginPage(page);
    const home = new HomePage(page);

    await login.goto();
    // credentials are read from environment variables by default
    await login.login();

    // adjust selector/assert depending on your app's post-login behavior
    await expect(page).toHaveURL(/dashboard|home|welcome/);
    await home.isLoaded();
  });
});

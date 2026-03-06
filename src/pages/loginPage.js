const BasePage = require('./basePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // TODO: replace selectors with real values from your app
    this.selectors = {
      username: 'input[name="username"]',
      password: 'input[name="password"]',
      submit: 'button[type="submit"]',
    };
  }

  async goto() {
    // leave space for the URL: use BASE_URL in .env
    await super.goto('/login');
  }

  async login(username = process.env.USERNAME, password = process.env.PASSWORD) {
    await this.page.waitForSelector(this.selectors.username);
    await this.type(this.selectors.username, username);
    await this.type(this.selectors.password, password);
    await this.click(this.selectors.submit);
  }
}

module.exports = LoginPage;

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    const base = process.env.BASE_URL || '';
    await this.page.goto(`${base}${path}`);
  }

  async click(locator) {
    await this.page.click(locator);
  }

  async type(locator, value) {
    await this.page.fill(locator, value);
  }

  async getText(locator) {
    return await this.page.textContent(locator);
  }
}

module.exports = BasePage;

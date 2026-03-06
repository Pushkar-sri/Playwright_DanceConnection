const BasePage = require('./basePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.selectors = {
      // update selectors to match your app
      header: 'h1',
    };
  }

  async isLoaded() {
    await this.page.waitForSelector(this.selectors.header);
    return (await this.getText(this.selectors.header)) || '';
  }
}

module.exports = HomePage;

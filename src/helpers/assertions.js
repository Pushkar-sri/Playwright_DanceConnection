const { expect } = require('@playwright/test');

async function expectTextContains(page, selector, text) {
  await page.waitForSelector(selector);
  const content = await page.textContent(selector);
  expect(content).toContain(text);
}

module.exports = { expectTextContains };

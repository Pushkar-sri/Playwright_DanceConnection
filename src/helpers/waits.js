async function waitForNavigation(page) {
  await page.waitForLoadState('networkidle');
}

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { waitForNavigation, wait };

// @ts-check
const { test, expect } = require('@playwright/test');

test('Test element visibility inside an Iframe', async ({ page }) => {
  await page.goto('https://iframetester.com');

  await page.locator('#url-search').fill('https://playwright.dev/docs/api/class-frame#frame-query-selector');
  await page.getByText('Render iframe', {exact: true}).click();

  // create a locator
  const iframeTest = await page.frameLocator('#iframe-window').locator('button.clean-btn.tocCollapsibleButton_TO0P');
  await iframeTest.click();
  await expect(page.frameLocator('#iframe-window').locator('ul.table-of-contents')).toBeVisible();
});

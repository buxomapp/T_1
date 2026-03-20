const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Navigate to local server
  await page.goto('http://localhost:8000');

  // Wait for the frames step to be visible
  await page.waitForSelector('#step-frames:not(.hidden)');

  // Click the Next button to go to handles step
  await page.click('#next-to-handles');

  // Wait for handles step to be visible
  await page.waitForSelector('#step-handles:not(.hidden)');

  // Wait a small bit for any transitions or focus application
  await page.waitForTimeout(100);

  // Take a screenshot showing the focus state
  // We'll evaluate if the h3 has focus
  const isFocused = await page.evaluate(() => {
    return document.activeElement === document.querySelector('#step-handles h3');
  });

  console.log(`h3 is focused: ${isFocused}`);

  await page.screenshot({ path: 'verification/handles_focused.png' });

  await browser.close();
})();

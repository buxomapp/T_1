const { test, expect } = require('@playwright/test');

test('should focus h3 on step transition', async ({ page }) => {
  await page.goto('file://' + process.cwd() + '/index.html');

  // Initially on frames step, so h3 shouldn't be focused unless explicitly done

  // Click next to go to handles step
  await page.click('#next-to-handles');

  // The 'Select Handles' heading should be focused
  await expect(page.locator('#step-handles h3')).toBeFocused();
  await page.screenshot({ path: 'verification/handles_focused.png' });

  // Click next to go to finish step
  await page.click('#next-to-finish');

  // The 'Your Designed Glasses' heading should be focused
  await expect(page.locator('#step-finish h3')).toBeFocused();
  await page.screenshot({ path: 'verification/finish_focused.png' });

  // Click restart
  await page.click('#restart');

  // The 'Select Frame' heading should be focused
  await expect(page.locator('#step-frames h3')).toBeFocused();
  await page.screenshot({ path: 'verification/frames_focused.png' });
});

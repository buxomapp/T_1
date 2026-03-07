const { test, expect } = require('@playwright/test');

test('verify focus management during step transitions', async ({ page }) => {
  await page.goto('http://localhost:8000');

  // Inject CSS to make focus visible for the screenshot
  await page.addStyleTag({ content: ':focus { outline: 4px solid red !important; }' });

  // Wait a little for UI to be ready
  await page.waitForTimeout(500);

  // Click 'Next' to go to step 2 (Handles)
  await page.click('#next-to-handles');

  // Wait a moment for transition and focus to be applied
  await page.waitForTimeout(500);

  // Assert focus is on the correct heading
  await expect(page.locator('#step-handles h3')).toBeFocused();

  // Take a screenshot showing focus on the step 2 heading
  await page.screenshot({ path: '/home/jules/verification/step2-focused.png' });

  // Click 'Next' to go to step 3 (Finish)
  await page.click('#next-to-finish');

  // Wait a moment
  await page.waitForTimeout(500);

  // Assert focus is on the correct heading
  await expect(page.locator('#step-finish h3')).toBeFocused();

  // Take a screenshot showing focus on the step 3 heading
  await page.screenshot({ path: '/home/jules/verification/step3-focused.png' });
});

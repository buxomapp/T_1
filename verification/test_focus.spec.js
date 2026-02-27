const { test, expect } = require('@playwright/test');

test.describe('Focus Management', () => {
    test.beforeEach(async ({ page }) => {
        // Go to the local server
        await page.goto('http://localhost:8000');
    });

    test('should move focus to heading when navigating steps', async ({ page }) => {
        // Step 1: Click Next to go to Handles
        await page.click('#next-to-handles');

        // Check that focus is on the h3 in Step 2
        // We use .evaluate() to check document.activeElement because .toBeFocused()
        // sometimes behaves differently with non-input elements unless configured perfectly.
        // However, standard expect(locator).toBeFocused() is the best practice if it works.
        const stepHandlesHeading = page.locator('#step-handles h3');
        await expect(stepHandlesHeading).toBeFocused();

        // Step 2: Click Next to go to Finish
        await page.click('#next-to-finish');

        // Check that focus is on the h3 in Step 3
        const stepFinishHeading = page.locator('#step-finish h3');
        await expect(stepFinishHeading).toBeFocused();

        // Step 3: Click Restart
        await page.click('#restart');

        // Check that focus is on the h3 in Step 1
        const stepFramesHeading = page.locator('#step-frames h3');
        await expect(stepFramesHeading).toBeFocused();
    });
});

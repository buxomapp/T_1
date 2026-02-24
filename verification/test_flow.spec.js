const { test, expect } = require('@playwright/test');

test.describe('Eyeglasses Designer Flow', () => {
    test.beforeEach(async ({ page }) => {
        // Go to the local server
        await page.goto('http://localhost:8000');
    });

    test('should verify the multi-step flow', async ({ page }) => {
        // Step 1: Select Frame
        const stepFrames = page.locator('#step-frames');
        const stepHandles = page.locator('#step-handles');
        const stepFinish = page.locator('#step-finish');
        const preview = page.locator('#preview');

        // Check initial visibility
        await expect(stepFrames).toBeVisible();
        await expect(stepHandles).toBeHidden();
        await expect(stepFinish).toBeHidden();
        await expect(preview).toBeVisible();

        // Check for frame buttons
        const roundBtn = stepFrames.locator('button[data-type="round"]');
        await expect(roundBtn).toBeVisible();

        // Click Next to go to Handles
        await page.click('#next-to-handles');

        // Step 2: Select Handles
        await expect(stepFrames).toBeHidden();
        await expect(stepHandles).toBeVisible();
        await expect(stepFinish).toBeHidden();

        // Check for handle buttons
        const thinBtn = stepHandles.locator('button[data-type="thin"]');
        await expect(thinBtn).toBeVisible();

        // Click Next to go to Finish
        await page.click('#next-to-finish');

        // Step 3: Finish
        await expect(stepFrames).toBeHidden();
        await expect(stepHandles).toBeHidden();
        await expect(stepFinish).toBeVisible();

        // Check for success message or restart button
        await expect(page.locator('#restart')).toBeVisible();

        // Click Restart
        await page.click('#restart');

        // Back to Step 1
        await expect(stepFrames).toBeVisible();
        await expect(stepHandles).toBeHidden();
        await expect(stepFinish).toBeHidden();
    });
});

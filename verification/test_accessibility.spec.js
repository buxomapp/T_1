const { test, expect } = require('@playwright/test');

test.describe('Eyeglasses Designer Accessibility', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8000');
    });

    test('should manage focus when navigating between steps', async ({ page }) => {
        // Click Next to go to Handles
        await page.click('#next-to-handles');

        // Check active element. It should be the heading of the next step.
        const activeElementTag = await page.evaluate(() => document.activeElement.tagName);
        const activeElementText = await page.evaluate(() => document.activeElement.textContent);

        expect(activeElementTag).toBe('H3');
        expect(activeElementText).toContain('Select Handles');

        // Go to next step
        await page.click('#next-to-finish');
        const activeElementTag2 = await page.evaluate(() => document.activeElement.tagName);
        const activeElementText2 = await page.evaluate(() => document.activeElement.textContent);
        expect(activeElementTag2).toBe('H3');
        expect(activeElementText2).toContain('Your Designed Glasses');

        // Restart
        await page.click('#restart');
        const activeElementTag3 = await page.evaluate(() => document.activeElement.tagName);
        const activeElementText3 = await page.evaluate(() => document.activeElement.textContent);
        expect(activeElementTag3).toBe('H3');
        expect(activeElementText3).toContain('Select Frame');
    });

    test('should have aria-pressed attributes on selection buttons', async ({ page }) => {
        // Check frame buttons
        const roundBtn = page.locator('button[data-type="round"]');
        await expect(roundBtn).toHaveAttribute('aria-pressed', 'true'); // Default active

        const squareBtn = page.locator('button[data-type="square"]');
        await expect(squareBtn).toHaveAttribute('aria-pressed', 'false');

        // Click square
        await squareBtn.click();
        await expect(squareBtn).toHaveAttribute('aria-pressed', 'true');
        await expect(roundBtn).toHaveAttribute('aria-pressed', 'false');
    });

    test('should update aria-label on preview', async ({ page }) => {
        const preview = page.locator('#preview');
        await expect(preview).toHaveAttribute('aria-label', 'Preview of eyeglasses with round frames and thin handles');

        // Change frame
        await page.click('button[data-type="square"]');
        await expect(preview).toHaveAttribute('aria-label', 'Preview of eyeglasses with square frames and thin handles');

        // Navigate to handles and change handle
        await page.click('#next-to-handles');
        await page.click('button[data-type="thick"]');
        await expect(preview).toHaveAttribute('aria-label', 'Preview of eyeglasses with square frames and thick handles');
    });
});

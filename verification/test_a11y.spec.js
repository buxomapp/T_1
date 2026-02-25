const { test, expect } = require('@playwright/test');

test.describe('Accessibility and Interaction', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:8000');
    });

    test('should update aria-pressed attribute on frame buttons', async ({ page }) => {
        const roundBtn = page.locator('button[data-type="round"]');
        const squareBtn = page.locator('button[data-type="square"]');

        // Check initial state
        await expect(roundBtn).toHaveAttribute('aria-pressed', 'true');
        await expect(squareBtn).toHaveAttribute('aria-pressed', 'false');

        // Click square button
        await squareBtn.click();

        // Check updated state
        await expect(roundBtn).toHaveAttribute('aria-pressed', 'false');
        await expect(squareBtn).toHaveAttribute('aria-pressed', 'true');
    });

    test('should update aria-pressed attribute on handle buttons', async ({ page }) => {
        // Navigate to handles step
        await page.click('#next-to-handles');

        const thinBtn = page.locator('button[data-type="thin"]');
        const thickBtn = page.locator('button[data-type="thick"]');

        // Check initial state
        await expect(thinBtn).toHaveAttribute('aria-pressed', 'true');
        await expect(thickBtn).toHaveAttribute('aria-pressed', 'false');

        // Click thick button
        await thickBtn.click();

        // Check updated state
        await expect(thinBtn).toHaveAttribute('aria-pressed', 'false');
        await expect(thickBtn).toHaveAttribute('aria-pressed', 'true');
    });
});

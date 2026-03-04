const { chromium } = require('@playwright/test');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Serve the app locally using python
    const { spawn } = require('child_process');
    const server = spawn('python3', ['-m', 'http.server', '8000']);

    // Wait a bit for server to start
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
        await page.goto('http://localhost:8000');

        // Wait for preview to be loaded
        await page.waitForSelector('#preview');

        // Take initial screenshot
        await page.screenshot({ path: 'verification/initial.png' });

        // Select square frame
        await page.click('button[data-type="square"]');
        await page.waitForTimeout(500); // Wait for potential transitions

        // Verify aria-pressed states
        const roundBtn = page.locator('button[data-type="round"]');
        const squareBtn = page.locator('button[data-type="square"]');
        const aviatorBtn = page.locator('button[data-type="aviator"]');

        const roundPressed = await roundBtn.getAttribute('aria-pressed');
        const squarePressed = await squareBtn.getAttribute('aria-pressed');
        const aviatorPressed = await aviatorBtn.getAttribute('aria-pressed');

        console.log(`Round aria-pressed: ${roundPressed}`);
        console.log(`Square aria-pressed: ${squarePressed}`);
        console.log(`Aviator aria-pressed: ${aviatorPressed}`);

        // Verify aria-label on preview
        const preview = page.locator('#preview');
        const ariaLabel = await preview.getAttribute('aria-label');
        console.log(`Preview aria-label: ${ariaLabel}`);

        // Verify role on preview
        const role = await preview.getAttribute('role');
        console.log(`Preview role: ${role}`);

        // Go to next step
        await page.click('#next-to-handles');
        await page.waitForTimeout(500);

        // Verify focus is on the h3
        const isH3Focused = await page.evaluate(() => document.activeElement.tagName === 'H3' && document.activeElement.textContent === 'Select Handles');
        console.log(`Is handles H3 focused: ${isH3Focused}`);

        // Take screenshot of second step
        await page.screenshot({ path: 'verification/step2.png' });

    } catch (e) {
        console.error(e);
    } finally {
        await browser.close();
        server.kill();
    }
})();

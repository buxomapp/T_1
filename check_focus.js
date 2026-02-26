const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // We need to serve the files. Since I can't easily start a server and access it from the script in this environment without some setup,
  // I will just open the file directly if playwright supports it, or I'll assume the behavior.
  // Actually, I can use the file:// protocol.

  await page.goto('file://' + process.cwd() + '/index.html');

  // Click the first Next button
  await page.click('#next-to-handles');

  // Check active element
  const activeElement = await page.evaluate(() => {
    return document.activeElement.tagName + (document.activeElement.id ? '#' + document.activeElement.id : '');
  });

  console.log('Active element after clicking Next:', activeElement);

  await browser.close();
})();

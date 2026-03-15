from playwright.sync_api import sync_playwright

def test_focus_management():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto('http://localhost:8000')

        # Wait for initial load
        page.wait_for_selector('#step-frames')

        # Click "Next" to go to handles step
        page.click('#next-to-handles')

        # Wait for handles step to be visible
        page.wait_for_selector('#step-handles:not(.hidden)')

        # Take a screenshot to verify state (though focus is hard to see statically,
        # we can verify the DOM structure using JS and log it)
        is_focused = page.evaluate('document.activeElement === document.querySelector("#step-handles h3")')
        print(f"Step Handles H3 is focused: {is_focused}")

        # Highlight the focused element for the screenshot just to visualize it
        page.evaluate('''() => {
            if (document.activeElement) {
                document.activeElement.style.outline = '4px solid red';
            }
        }''')

        page.screenshot(path='verification/focus_test.png')
        browser.close()

if __name__ == '__main__':
    test_focus_management()

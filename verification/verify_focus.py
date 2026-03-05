from playwright.sync_api import sync_playwright

def verify_focus():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Go to local app
        page.goto("http://localhost:8000")

        # Add CSS to visualize focus for the screenshot
        page.add_style_tag(content="""
            :focus {
                outline: 4px solid red !important;
                outline-offset: 4px;
            }
        """)

        # Wait for the first step to be visible
        page.locator('#step-frames').wait_for(state="visible")

        # Click Next
        page.click('#next-to-handles')

        # Wait for second step and take a screenshot showing focus on the h3
        page.locator('#step-handles').wait_for(state="visible")

        # Wait a tiny bit for the focus to settle visually (if needed)
        page.wait_for_timeout(500)

        # Take screenshot
        page.screenshot(path="verification/focus_state.png")

        browser.close()

if __name__ == "__main__":
    verify_focus()

from playwright.sync_api import sync_playwright

def verify_focus():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Go to the local server
        page.goto("http://localhost:8000")

        # Click the first Next button
        page.click('#next-to-handles')

        # Add a small delay to ensure focus has shifted and transitions (if any) are done
        page.wait_for_timeout(500)

        # Check active element using JavaScript
        active_element_id = page.evaluate("document.activeElement.parentElement.id")
        active_element_tag = page.evaluate("document.activeElement.tagName")
        print(f"Active Element Parent ID: {active_element_id}")
        print(f"Active Element Tag: {active_element_tag}")

        # Take a screenshot to visualize focus state (though programmatic focus may not always have a visual ring by default unless specified by CSS)
        page.screenshot(path="verification/focus_step_2.png")

        # Click the second Next button
        page.click('#next-to-finish')
        page.wait_for_timeout(500)

        active_element_id = page.evaluate("document.activeElement.parentElement.id")
        active_element_tag = page.evaluate("document.activeElement.tagName")
        print(f"Active Element Parent ID: {active_element_id}")
        print(f"Active Element Tag: {active_element_tag}")

        page.screenshot(path="verification/focus_step_3.png")

        browser.close()

if __name__ == "__main__":
    verify_focus()

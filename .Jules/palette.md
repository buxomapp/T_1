## 2024-03-12 - Focus Management in Multi-Step Wizards
**Learning:** When navigating between dynamically displayed "steps" in a single-page application (like a multi-step wizard), keyboard focus is lost if the active element is hidden, making it difficult for screen reader users and keyboard navigators to follow the flow.
**Action:** Always programmatically move focus to the primary heading (`<h3>`) of the newly revealed step container. The heading must have `tabindex="-1"` so it can receive programmatic focus without entering the normal tab order.

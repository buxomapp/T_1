## 2024-05-18 - SPA Focus Management in Wizard UI
**Learning:** When navigating between views in a Single Page Application (like our wizard UI), screen readers lose context if focus isn't explicitly managed. Simply hiding/showing DOM elements is not enough.
**Action:** Always programmatically set focus to the primary heading (e.g., `<h3>` with `tabindex="-1"`) of the newly visible section when transitioning between steps in a flow.

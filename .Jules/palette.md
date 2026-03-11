## 2024-03-11 - SPA Focus Management
**Learning:** In Single Page Applications (SPAs) with wizard or multi-step flows, transitioning between steps visually leaves keyboard focus and screen readers stranded.
**Action:** Always programmatically apply `.focus()` to the primary heading (with `tabindex="-1"`) of the newly active step when navigating to ensure proper accessibility context is maintained.

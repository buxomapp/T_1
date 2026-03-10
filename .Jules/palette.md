## 2026-03-10 - Programmatic Focus Management for Step Transitions
**Learning:** In multi-step wizards or single-page applications, visually updating the content is not enough for screen readers. Managing focus programmatically by moving it to the newly revealed step's heading (made focusable with `tabindex="-1"`) ensures users are immediately aware of the context change and can continue navigation from a logical point.
**Action:** Always use `tabindex="-1"` on target elements and call `.focus()` when programmatically revealing new major sections or steps in a flow.

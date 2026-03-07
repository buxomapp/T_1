## 2026-03-07 - Multi-step Wizard Focus Management
**Learning:** In a multi-step flow where DOM elements are hidden/shown (e.g. adding/removing `hidden` class), keyboard and screen reader users lose context when the new step appears because focus remains on the clicked button (which may become hidden).
**Action:** Always add `tabindex="-1"` to the new step's heading and programmatically call `.focus()` on it during transition. This safely routes focus to the top of the new step without making it part of the normal tab order.

## 2026-03-16 - Wizard Focus Management
**Learning:** When navigating between wizard steps by hiding/showing containers, keyboard focus is lost. This is a critical accessibility issue, as screen readers lose context and keyboard users have to start tabbing from the top of the page.
**Action:** Always programmatically set focus to a logical element in the newly active step (like its main heading with `tabindex="-1"`) to maintain context and logical tab order.

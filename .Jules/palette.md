## 2024-03-19 - Focus Management in Multi-step Wizards
**Learning:** When building multi-step wizard interfaces where navigation buttons ("Next", "Restart") disappear or are replaced upon click, screen reader and keyboard focus can be lost. To maintain a smooth and accessible experience, focus must be programmatically shifted.
**Action:** Always shift focus to the heading (e.g., `<h3>` with `tabindex="-1"`) of the newly revealed step or view immediately after the transition.

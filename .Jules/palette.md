## 2024-05-27 - Missing ARIA Labels on Icon-Only Buttons
**Learning:** Icon-only buttons used for actions like "Edit", "Delete", or "More Options" within list items and modals frequently lack `aria-label` and `title` attributes, making them inaccessible to screen readers and lacking tooltips for mouse users.
**Action:** When creating new icon-only buttons for actions like Edit/Delete/Close/More, always include `aria-label` and `title` attributes. Provide focus-visible styles for keyboard navigation and `aria-hidden="true"` to the inner icon span.

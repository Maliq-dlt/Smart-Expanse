
## 2024-05-18 - Prevent Redundant Screen Reader Output on Keyboard Shortcuts
**Learning:** Adding visual keyboard shortcut indicators (like `⌘K`) inside elements can lead to confusing and redundant readout by screen readers. Furthermore, standard icon-only buttons need `title` attributes for sighted users to discover functionality via hover tooltips, alongside standard `aria-label`s.
**Action:** Always apply `aria-hidden="true"` to structural icon elements and text used exclusively as a visual shortcut hint. Always ensure icon-only buttons include both an `aria-label` and `title` attribute, plus `focus-visible` styling for keyboard navigation.

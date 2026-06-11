## 2026-06-11 - Enhanced Header Accessibility
**Learning:** Icon-only action buttons in main layout headers (like TopBar) often lack `title` tooltips for visual users and proper `focus-visible` styles for keyboard navigation, making them harder to discover and use.
**Action:** Added `title` attributes matching `aria-label`s, `focus-visible:ring-2` for keyboard users, and `aria-hidden="true"` on inner icon elements to prevent screen reader redundancy.

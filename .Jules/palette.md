
## 2024-05-18 - Icon-Only Buttons and Shortcut Text Accessibility
**Learning:** In the `TopBar.tsx` component, icon-only buttons relied solely on `aria-label`, missing visual hints for sighted mouse users and lacking clear focus indicators for keyboard navigation. Additionally, visual icons (using the `material-symbols-outlined` class) and keyboard shortcut texts (like "⌘K") were being read out by screen readers, causing redundancy and confusion.
**Action:** When adding icon-only buttons, always include `title` attributes for native hover tooltips, ensure visible focus states with `focus-visible` utility classes, and apply `aria-hidden="true"` to purely visual elements (like icons and shortcut texts) to streamline the screen reader experience.


## 2024-05-18 - [Icon Button Accessibility and Shortcuts]
**Learning:** Adding both `aria-label` (for screen readers) and `title` (for native tooltips) improves usability for icon-only buttons. Additionally, inner elements containing decorative icon text (e.g. material symbols) or visual keyboard shortcut hints (e.g. "⌘K") should have `aria-hidden="true"` so screen readers don't misinterpret them when the parent element already provides context or an `aria-label`.
**Action:** When creating or fixing icon buttons, ensure they have `aria-label`, `title`, focus outlines (`focus-visible:ring-2`), and `aria-hidden="true"` on the inner icon and any decorative shortcut texts.

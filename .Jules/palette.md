
## 2024-05-21 - Icon-Only Button Accessibility Pattern
**Learning:** Found multiple instances where icon-only buttons lacked proper `title` tooltips for mouse users and `aria-hidden="true"` on the inner icon elements. Additionally, `focus-visible` styles for keyboard navigation were missing. Also discovered that `aria-label` and `title` attributes need to be consistently localized to Indonesian (e.g. "Tampilkan Saldo" instead of "Show Balance") to match the application's primary UI language.
**Action:** When adding or auditing icon-only buttons, ensure they have: 1) Indonesian `aria-label`, 2) matching `title` tooltip, 3) `aria-hidden="true"` on the inner icon, and 4) `focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] outline-none` classes for keyboard navigation.

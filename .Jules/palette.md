## 2024-05-18 - Added Tooltips and ARIA Labels to Icon-Only Buttons
**Learning:** Found an accessibility issue pattern where several icon-only buttons lacked proper screen reader labels and hover tooltips. Also, the inner icon text strings were exposed to screen readers instead of being hidden.
**Action:** When creating icon-only buttons using `material-symbols-outlined` or similar spans, always include `aria-label`, `title`, and add `aria-hidden="true"` to the inner span icon. Keep the labels consistent with the existing application language (Indonesian).

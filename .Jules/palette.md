## 2025-02-23 - Accessibility improvements for icon-only buttons
**Learning:** The app makes heavy use of icon-only action buttons (e.g., delete, edit) in lists like goals, budgets, and transactions, but these buttons lack essential screen reader context (`aria-label`) and hover context (`title`), limiting accessibility.
**Action:** Implemented a standard pattern for icon-only buttons adding `aria-label` and `title` (using Indonesian text), along with focus-visible styling and `aria-hidden="true"` on the inner icon.

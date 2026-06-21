## 2026-06-21 - Comprehensive Icon Button Accessibility
**Learning:** Adding `aria-label` alone isn't enough for icon-only buttons. Screen readers might misinterpret the visual text (like 'visibility_off'), and sighted keyboard/mouse users miss out on context.
**Action:** Always combine `aria-label`, a matching `title` for hover tooltips, `focus-visible` styling for keyboard navigation, and `aria-hidden="true"` on the inner visual icon element.

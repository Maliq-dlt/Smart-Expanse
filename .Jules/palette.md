## 2024-06-18 - [Add aria-labels to icon buttons]
**Learning:** Icon-only buttons lack inherent context for screen reader users and native tooltips for mouse users. Adding `aria-label` provides programmatic accessibility, while adding `title` provides a native tooltip on hover. Combining these with `focus-visible` styles ensures keyboard users get visual feedback, and `aria-hidden="true"` on the icon itself prevents redundant readouts.
**Action:** Always include `aria-label`, `title`, focus styles, and `aria-hidden="true"` on icon-only buttons for a complete accessible experience.

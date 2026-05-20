
## 2024-05-20 - Accessible Icon-Only Buttons for List Actions
**Learning:** Icon-only action buttons in mapped lists (like edit/delete categories) lack context for screen readers and keyboard navigation when they only contain visual icons.
**Action:** Always add descriptive aria-label with item name context (e.g. "Edit kategori [name]"), title attributes for tooltips, focus-visible styles, and aria-hidden="true" to the inner icon element.

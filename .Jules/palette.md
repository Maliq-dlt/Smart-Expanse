## 2026-06-01 - Add tooltips and proper a11y to icon buttons
**Learning:** Icon-only buttons often lack native tooltips on hover which makes them harder to discover for non-screen reader users. Additionally, material symbol icons rely on ligatures (e.g., "visibility_off") which might be read aloud inappropriately by some assistive tech if they are not explicitly hidden.
**Action:** Always add both `aria-label` for screen readers and `title` for native visual tooltips on icon-only buttons. Always apply `aria-hidden="true"` to the inner material symbols to avoid confusing screen reader output.

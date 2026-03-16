## 2025-05-15 - [Accessibility & Tooltips]
**Learning:** Icon-only buttons (like theme toggles and collapsed sidebar items) need both ARIA labels for screen readers and tooltips for sighted users. When using tooltips on elements with overlapping badges (like notifications), applying `pointer-events-none` to the badge prevents it from intercepting hover events and causing the tooltip to flicker.
**Action:** Always add `aria-label` to `TooltipTrigger` when it wraps an icon-only button, and use `pointer-events-none` on overlapping UI elements.

## 2025-05-15 - [Refactoring for UX maintainability]
**Learning:** To keep accessibility improvements (like tooltips) under PR line limits while ensuring consistency across many similar items (like sidebar links), refactoring recurring patterns into local helper components (e.g., `NavItem`) is the most efficient and maintainable approach.
**Action:** Refactor repeated navigation patterns into a local component that centralizes accessibility logic (tooltips, ARIA labels, active states).

## 2025-05-15 - [Dashboard Accessibility & Navigation Polish]
**Learning:** Icon-only buttons (common in collapsed sidebars and toolbars) require both `aria-label` for screen readers and Tooltips for sighted users to maintain usability. Applying `pointer-events-none` to overlapping elements (like notification badges) prevents interaction interference with the underlying button/tooltip.
**Action:** Always encapsulate repetitive navigation patterns into a helper component (like `NavItem`) to implement accessibility features consistently across all links while keeping the main component clean.

## 2025-05-15 - Tooltips for Collapsed Navigation
**Learning:** In dashboards with collapsible sidebars, icon-only states (collapsed) lose critical text context. Adding Tooltips with `delayDuration={0}` provides immediate feedback and maintains usability without visual clutter in the expanded state.
**Action:** Use a local `NavItem` helper component to encapsulate Tooltip logic and maintain a clean loop in the main Sidebar component, ensuring `aria-label` is also applied to the icon-only links.

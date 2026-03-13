## 2025-05-14 - [Sidebar Accessibility and Tooltips]
**Learning:** Collapsing a sidebar to icons without providing tooltips or ARIA labels makes the interface inaccessible to screen readers and difficult for users to navigate once textual context is removed.
**Action:** Always wrap icon-only navigation links in Tooltips and provide descriptive ARIA labels to ensure both visual and screen-reader accessibility. Refactoring into a reusable component (like `NavItem`) keeps the implementation clean and DRY.

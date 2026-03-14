## 2025-05-14 - [Sidebar Accessibility & UX]
**Learning:** Icon-only navigation buttons in a collapsed sidebar must have both tooltips for visual users and ARIA labels for screen reader users. However, when the sidebar is expanded and the text label is visible, the ARIA label on the button/trigger should be removed to avoid redundant announcements by screen readers.
**Action:** Use conditional ARIA labels like `aria-label={collapsed ? name : undefined}` on the `TooltipTrigger` or the button itself.

## 2025-05-14 - [Code Refactoring for UX Enhancements]
**Learning:** Refactoring repeated UI patterns into local helper components (like `NavItem`) helps keep the main component clean and allows for more robust implementation of UX features (like tooltips and ARIA attributes) while staying within line-count constraints for micro-UX changes.
**Action:** Identify repeated patterns and refactor into small, focused local components when adding accessibility or interaction layers.

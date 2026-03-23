# Palette's Journal

## 2025-05-22 - [Refactor for Scalable UX Enhancements]
**Learning:** When adding accessibility features like tooltips to multiple similar elements, refactoring recurring patterns into local helper components (e.g., `NavItem`) keeps the code clean and stays within PR size constraints while improving maintainability.
**Action:** Identify repeated UI patterns early and refactor into sub-components before applying widespread UX/A11y improvements.

## 2025-05-22 - [Tooltip & ARIA Label Placement]
**Learning:** When using `TooltipTrigger asChild` with icon-only buttons, placing the `aria-label` directly on the `Button` or `Link` is more semantic and reliable for screen readers than placing it on the `TooltipTrigger`.
**Action:** Always prefer placing accessible names on the interactive element itself.

## 2025-05-22 - [Badge Interception of Hover Events]
**Learning:** Badges placed on top of buttons (like notification counters) can intercept hover events, causing tooltips to flicker or fail to trigger.
**Action:** Apply `pointer-events-none` to decorative or informational badges that overlap interactive elements with tooltips.

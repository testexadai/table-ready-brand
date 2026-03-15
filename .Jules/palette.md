## 2024-05-22 - Preventing Tooltip Flickering with Badges
**Learning:** When a Badge component is placed inside an element with a Tooltip (like a sidebar link), it can intercept mouse events, causing the tooltip to flicker as the mouse moves over the badge.
**Action:** Apply `pointer-events-none` to Badge components that are children of Tooltip triggers to ensure a smooth hover experience.

## 2024-05-22 - Accessible Icon-Only Buttons in Collapsible Sidebars
**Learning:** Icon-only buttons in a collapsed sidebar lack text labels, making them inaccessible to screen readers and confusing for users.
**Action:** Use a combination of `aria-label` for screen readers and `Tooltip` for visual users on all icon-only buttons. When refactoring, create a helper component (e.g., `NavItem`) to handle the conditional logic for labels and tooltips based on the sidebar's state.

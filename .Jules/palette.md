## 2024-05-22 - Sidebar Icon Accessibility
**Learning:** Collapsed sidebars with icon-only navigation require both tooltips and explicit ARIA labels to maintain accessibility and usability. Tooltips provide visual discovery, while ARIA labels ensure screen reader compatibility when text labels are hidden.
**Action:** Always wrap icon-only navigation items in Tooltips and provide corresponding `aria-label` attributes when the parent container is in a collapsed state.

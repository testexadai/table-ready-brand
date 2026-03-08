## 2024-05-24 - [Sidebar Accessibility and Tooltips]
**Learning:** Collapsed sidebars with icon-only navigation significantly benefit from tooltips. Users often don't memorize icon meanings, especially in specialized apps. Additionally, ARIA labels on state-toggle buttons (like expand/collapse) are essential for screen reader users to understand current state and action.
**Action:** Always wrap icon-only sidebar links in accessible Tooltips when collapsed. Use conditional labels for toggle buttons based on their current state.

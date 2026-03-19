# Palette's Journal

## 2025-05-15 - [Accessible Navbar Tooltips]
**Learning:** Icon-only buttons (like theme toggles and notification bells) require both `aria-label` for screen readers and `Tooltip` for visual users to be fully accessible. When a `Badge` overlaps a button, `pointer-events-none` on the badge prevents it from intercepting hover events that trigger tooltips.
**Action:** Always pair tooltips with ARIA labels on icon-only buttons and ensure overlapping elements don't block pointer events.

## 2025-05-14 - Icon-only Navigation Accessibility
**Learning:** Icon-only buttons and links, common in collapsed sidebars, provide poor UX and zero accessibility without explicit labels and tooltips. Screen readers cannot identify them, and users may not recognize abstract icons.
**Action:** Always wrap icon-only interactive elements in a `Tooltip` and provide a descriptive `aria-label`. Use `pointer-events-none` on overlapping elements like badges to ensure the tooltip trigger functions correctly.

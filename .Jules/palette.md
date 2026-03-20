## 2025-05-15 - [Unified Sidebar & Navbar Accessibility Enhancements]
**Learning:** Icon-only buttons (collapsed sidebar links, toggle buttons, notification bells) require both descriptive `aria-label` for screen readers and `Tooltip` for visual context to ensure full accessibility and a seamless user experience.
**Action:** Always wrap icon-only interactive elements in a `Tooltip` with a descriptive label and apply a matching `aria-label` to the trigger component.

## 2025-05-15 - [UX Pattern: Badge Hover Interference]
**Learning:** When a `Badge` (e.g., notification count) overlaps an icon button with a `Tooltip`, the badge can intercept mouse events, causing the tooltip to flicker or fail to trigger.
**Action:** Apply `pointer-events-none` to badges that overlap interactive elements to ensure they don't interfere with hover states and tooltips.

## 2025-05-15 - [UX Pattern: Navigation Responsiveness]
**Learning:** Using `delayDuration={0}` for tooltips on frequently used navigation elements (Sidebar, Navbar) makes the interface feel significantly more responsive and snappy.
**Action:** Use `delayDuration={0}` for navigation-related tooltips to improve the perceived performance of the UI.

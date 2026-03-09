## 2025-05-15 - [Badge Interaction Over Tooltips]
**Learning:** When a Badge (or any overlay) is placed over a button that has a Tooltip, it can intercept mouse events, causing the tooltip to flicker or fail to appear when hovering directly over the badge.
**Action:** Always add 'pointer-events-none' to decorative or purely informative badges that overlap interactive elements to ensure the parent's hover and click states remain consistent.

## 2025-05-14 - [Immediate Feedback with Tooltips]
**Learning:** For navigation elements and frequent dashboard actions, setting `delayDuration={0}` on Tooltips significantly improves the perception of application responsiveness. Users expect immediate confirmation of icon meanings in a professional dashboard context.
**Action:** Always apply `delayDuration={0}` to Tooltips wrapping sidebar navigation and navbar action icons.

## 2025-05-14 - [Badge Event Interception]
**Learning:** Overlapping UI elements like notification Badges can intercept hover events intended for their parent buttons, causing Tooltips to flicker or fail to trigger.
**Action:** Apply `pointer-events-none` to Badges positioned over interactive elements (like icon buttons) to ensure consistent hover/tooltip behavior.

## 2025-05-14 - [Refactoring for Tooltip Maintainability]
**Learning:** Adding Tooltips and ARIA labels to multiple similar navigation items can quickly exceed PR line limits and lead to code duplication.
**Action:** Refactor recurring navigation patterns into local helper components (e.g., `NavItem`) that encapsulate Tooltip, ARIA, and active state logic.

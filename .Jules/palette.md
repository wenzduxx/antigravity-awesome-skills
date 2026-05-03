## 2024-05-03 - Focus states and semantic state for SkillStarButton and SkillCard
**Learning:** Interactive navigation cards (like `SkillCard`) and toggle buttons (`SkillStarButton`) lacked visual focus indicators for keyboard navigation. Additionally, toggle buttons didn't convey their state semantically to screen readers.
**Action:** Always include `focus-visible:ring-2` with appropriate offset for keyboard users, and use `aria-pressed` for toggle buttons to ensure state changes are accurately announced by screen readers.

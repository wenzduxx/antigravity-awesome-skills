## 2025-05-02 - SkillStarButton ARIA Enhancement
**Learning:** For toggle-like save buttons with asynchronous operations, relying solely on dynamic labels or titles isn't fully accessible to screen readers.
**Action:** Always add `aria-pressed` for toggle states and `aria-busy` for loading operations to provide complete semantic context to assistive technologies.

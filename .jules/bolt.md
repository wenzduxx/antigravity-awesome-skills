## 2024-05-09 - Fetch dependencies concurrently in Context
**Learning:** In `SkillContext.tsx`, `fetchSkillsAndStars` was fetching skills and then fetching stars sequentially. Since they are independent data sources (static JSON and Supabase), this created an unnecessary waterfall that slowed down the initial render.
**Action:** Always fetch independent data sources concurrently using `Promise.all` instead of sequentially.

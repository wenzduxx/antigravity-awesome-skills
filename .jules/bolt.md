
## 2026-05-10 - Optimize Initial Data Load
**Learning:** Sequential network requests in `SkillContext.tsx` caused a network waterfall, increasing initial load latency for users.
**Action:** Always fetch independent network resources concurrently using `Promise.all`, such as when loading skills JSON and Supabase stars.

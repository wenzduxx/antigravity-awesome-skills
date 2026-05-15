## 2024-05-24 - Data Fetching Concurrency
**Learning:** In the `SkillContext`, fetching the skills index JSON and the stars from Supabase are done sequentially but they could easily be done concurrently. Supabase calls can be started concurrently. Supabase's JS client uses a lazy `PostgrestBuilder` which needs to be chained with `.then()` to force execution without `await` or `Promise.all`.
**Action:** Initiate independent network fetches concurrently and avoid `Promise.all` if one data source is needed for immediate rendering.

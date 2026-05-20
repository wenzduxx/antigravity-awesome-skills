## 2024-05-20 - Resolve Supabase Network Waterfalls
**Learning:** Supabase's JS client uses a lazy `PostgrestBuilder`. To execute a query concurrently and prevent a network waterfall (e.g. while also fetching static JSON files), you must force it to start executing immediately. Awaiting it later or using Promise.all doesn't help if it hasn't actually started.
**Action:** Chain `.then()` onto the Supabase query (e.g. `.then(res => res as { data: T, error: unknown })`) to force it to run immediately concurrently with other independent asynchronous fetches.

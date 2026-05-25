## 2026-05-25 - Fix Supabase Network Waterfall
**Learning:** Supabase's JS client uses a lazy `PostgrestBuilder` for queries. To force a concurrent Supabase query to execute immediately without `await` or `Promise.all` (useful for avoiding network waterfalls when loading independent data sources), you must chain `.then(res => res as TypedResponse).catch(err => ({ error: err, data: null }))` and store the resulting promise as a `PromiseLike`.
**Action:** Use `.then()` chaining on Supabase queries to immediately initiate them when executing concurrent fetch operations without `Promise.all`.

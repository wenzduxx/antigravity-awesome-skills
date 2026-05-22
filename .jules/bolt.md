## 2024-05-22 - Optimize Supabase query waterfall

**Learning:** When loading data in `apps/web-app`, avoiding network waterfalls is important. Supabase's JS client uses a lazy `PostgrestBuilder`. To force a concurrent Supabase query to execute immediately without `await` or `Promise.all` (which would wait for both the long fetch and the database before rendering first data), you must chain `.then()`. Also, you must assign the resulting promise back to `PromiseLike<{...}>` or `<{...}>` instead of `Promise` if the types complain.

**Action:** When firing off concurrent database and network requests, initialize the Supabase promises via `.then()` and store them to await sequentially later.

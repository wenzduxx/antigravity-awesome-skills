## 2026-05-13 - Fix Network Waterfall with Supabase
**Learning:** Supabase PostgrestBuilder is lazy. To force a concurrent query to execute immediately without awaiting it directly, you must chain `.then()`.
**Action:** Always chain `.then()` when attempting to start Supabase queries concurrently with other network requests to avoid waterfalls while preserving incremental rendering.

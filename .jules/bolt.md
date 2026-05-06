## 2025-02-28 - Parallelize Independent Network Requests
**Learning:** The application was experiencing a network waterfall by fetching `skills.json` and `skill_stars` sequentially. Since these endpoints are independent, fetching them in parallel avoids blocking the full catalog load on the Supabase request latency.
**Action:** Always check if multiple `await` statements can be executed concurrently by initiating promises early, especially when they fetch data from different sources (like a static JSON file and a database).

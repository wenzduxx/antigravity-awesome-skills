## 2025-02-24 - Prevent Network Waterfalls in Incremental React Renders
**Learning:** When a data source is needed for immediate incremental rendering, don't use `Promise.all` with slower secondary requests (like analytics/stars) as it blocks the core render.
**Action:** Start promises concurrently at the beginning of the function but await them sequentially. Await the primary data first, update state to trigger the core UI render, and then await the secondary promises.

## 2024-05-17 - Concurrent Data Fetching with Supabase
**Learning:** Supabase queries are lazy and require chaining \`.then()\` to force immediate execution and prevent network waterfalls when parallelizing requests.
**Action:** When fetching data independently without \`Promise.all()\`, remember to chain \`.then(res => res)\` to Supabase queries to start them early and avoid waiting for other async tasks.

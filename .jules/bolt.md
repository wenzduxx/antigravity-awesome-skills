## 2024-05-27 — Fix Initial Load Network Waterfall
**Where:** `apps/web-app/src/context/SkillContext.tsx` (`fetchSkillsAndStars`)
**Symptom:** Sub-optimal LCP/TBT because `supabase` query for community stars was awaited sequentially after fetching and parsing the `skills.json` file.
**Root cause:** Sequential `await` in `fetchSkillsAndStars` where two independent data sources (static JSON and dynamic DB) were fetched one after another.
**Resolution:** fixed. Initiated Supabase query concurrently before the loop over `skills.json` candidate URLs. Used `Promise.resolve(supabase.from(...)).then().catch()` to eagerly force execution because Supabase client uses a lazy PostgrestBuilder.
**Next time:** Watch out for `supabase.from()` calls in Promise arrays; force them to evaluate eagerly using `.then()` if expecting concurrent fetching outside of `Promise.all()`.

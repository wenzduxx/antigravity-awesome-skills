
## 2024-05-23 - Remove Hardcoded Supabase Secrets
**Vulnerability:** Hardcoded credentials (`VITE_SUPABASE_URL` fallback and `VITE_SUPABASE_ANON_KEY` publishable key fallback) were present directly in `apps/web-app/src/lib/supabase.ts`, making them easily extractable from the codebase.
**Learning:** Even though the Supabase Anon Key is intended for public, read-only access (via row-level security), hardcoding it directly in source code is an anti-pattern. If the keys are missing or not provided during build, it's safer to have the app gracefully degrade instead of attempting to use fallback keys that might not match the environment or could be abused.
**Prevention:** Rely strictly on `import.meta.env` for all external service credentials in Vite apps. If the required keys are missing, the client instantiation should be skipped or set to `null` to ensure the application fails safely rather than using rogue credentials.

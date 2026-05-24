## 2026-05-24 - Hardcoded Supabase Credentials
**Vulnerability:** Found hardcoded fallback `supabaseUrl` and `supabaseAnonKey` inside `apps/web-app/src/lib/supabase.ts` which could lead to exposure of project's environment.
**Learning:** Hardcoded credentials are often left behind during development to avoid having to setup `.env` files locally. They should never be checked into version control.
**Prevention:** Use placeholder strings like `https://placeholder.supabase.co` and `placeholder-key` as fallback if environment variables are missing, to ensure type safety without leaking real keys.

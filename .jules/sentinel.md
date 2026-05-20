## 2025-02-28 - Redundant Security Fixes
**Vulnerability:** Reverse Tabnabbing via target=_blank without rel=noopener
**Learning:** Adding noopener when noreferrer is already present is redundant because noreferrer implicitly provides the protection of noopener according to the HTML spec. It adds no real security benefit. Also, running pnpm install inside a monorepo subfolder creates rogue lock files.
**Prevention:** Verify if existing protections already cover the vulnerability (e.g. noreferrer implies noopener). Always run pnpm install from the monorepo root.

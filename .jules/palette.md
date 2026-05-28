## 2025-05-28 - Global focus styles and Tailwind overrides
**Type:** a11y
**Insight:** The global `index.css` sets a `*:focus-visible` rule that overrides Tailwind 4's `focus-visible:outline-none` when applying custom focus rings to interactive components, because it appears after the `@import "tailwindcss";` declaration.
**Where:** Global CSS (`index.css`) vs Tailwind utility classes in components (like `SkillStarButton.tsx`)
**Action next time:** When adding explicit `focus-visible` classes to replace default outlines, be aware that `focus-visible:outline-none` might not work due to specificity or ordering. This may require restructuring CSS or using `!important` to suppress the default teal outline, though in this PR we added ring offsets to ensure it remains visible even with the default outline still being present.

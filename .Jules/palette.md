## 2026-05-16 - Focus Outlines
**Learning:** Tailwind CSS removes default browser focus outlines. Global CSS focus styles often have poor contrast or get masked on custom backgrounds.
**Action:** Always add explicit `focus-visible` Tailwind classes (e.g., `focus-visible:ring-2 focus-visible:ring-offset-2`) to interactive elements like buttons and links to guarantee accessible focus states.

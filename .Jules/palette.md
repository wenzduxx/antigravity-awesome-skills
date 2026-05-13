## 2024-05-24 - Explicit Focus Styles on Custom Components
**Learning:** Global CSS focus styles (`*:focus-visible`) often have poor contrast or get masked by custom background colors on components. Relying purely on global outlines fails accessibility guidelines for interactive components like buttons and links that define their own rich background states.
**Action:** Always add explicit `focus-visible` Tailwind classes (e.g., `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-{color}`) directly to interactive elements.

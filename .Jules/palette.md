## 2024-05-18 - Explicit Focus Visible Styles Needed

**Learning:** Tailwind CSS removes default browser focus outlines, and global CSS focus styles (like `*:focus-visible`) can have poor contrast or be masked by custom component backgrounds. Relying on default focus states leads to inaccessible UI for keyboard users on interactive elements like links and buttons.

**Action:** Always add explicit `focus-visible` Tailwind classes (e.g., `focus-visible:ring-2 focus-visible:ring-offset-2`) with appropriate colors and offsets to all interactive elements to ensure clear, high-contrast focus indicators.


## 2024-05-20 - Explicit Focus Styles on Interactive Elements
**Learning:** Default global CSS focus styles (like `*:focus-visible`) often have poor contrast or get masked by custom background colors on UI components like buttons.
**Action:** Always add explicit `focus-visible` Tailwind classes (e.g., `focus-visible:ring-2 focus-visible:ring-offset-2`) to interactive elements like buttons and links to guarantee accessible focus states across different color schemes.

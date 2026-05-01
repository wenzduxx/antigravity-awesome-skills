## 2025-05-01 - Added clear button to search input
**Learning:** Adding a clear button inside a search input with a value provides a significant usability improvement, especially when filtering long lists of skills. It saves the user from selecting all text and deleting it manually.
**Action:** When implementing search inputs, always consider adding a conditionally rendered clear button that resets the search state and retains keyboard accessibility (e.g., using `aria-label` and `focus-visible` styles).

## 2023-10-27 - [Dynamic ARIA labels for stateful buttons]
**Learning:** Adding dynamic ARIA labels based on state (`hasSaved`) drastically improves screen reader experience compared to static labels for toggle buttons.
**Action:** Always verify if a button toggles state, and update its `aria-label` dynamically to reflect its current state and action.

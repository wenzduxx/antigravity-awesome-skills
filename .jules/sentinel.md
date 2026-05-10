## 2024-05-10 - [Target Blank Vulnerability]
**Vulnerability:** External links with `target="_blank"` missing the `noopener` attribute.
**Learning:** While `noreferrer` provides some protection in modern browsers, explicitly stating `noopener noreferrer` is required for defense in depth and broader browser compatibility to prevent reverse tabnabbing.
**Prevention:** Always use `rel="noopener noreferrer"` for any `target="_blank"` anchor tag in React codebases.

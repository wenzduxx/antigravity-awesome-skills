## 2024-05-24 - Added rel="noopener noreferrer" to external links
**Vulnerability:** External links with `target="_blank"` were missing `rel="noopener noreferrer"`.
**Learning:** `rel="noreferrer"` alone does not fully prevent Reverse Tabnabbing attacks; `noopener` is required to ensure the newly opened tab cannot access the `window.opener` object of the referring page, thus preventing malicious redirects or access to sensitive information.
**Prevention:** Always use `rel="noopener noreferrer"` when opening external links with `target="_blank"` to protect users from Reverse Tabnabbing.

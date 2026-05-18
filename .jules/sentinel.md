## 2026-05-18 - Prevent Reverse Tabnabbing in target="_blank" Links
**Vulnerability:** External links opening in new tabs (`target="_blank"`) were missing the `noopener` attribute, presenting a risk of reverse tabnabbing attacks where the newly opened site could potentially access the original `window` object via `window.opener`.
**Learning:** While `noreferrer` implies `noopener` in modern browsers, explicitly declaring `rel="noopener noreferrer"` is a robust security standard that ensures complete protection across all environments and compliance with security linting rules.
**Prevention:** Always explicitly include both `noopener` and `noreferrer` in the `rel` attribute whenever using `target="_blank"` for external links.

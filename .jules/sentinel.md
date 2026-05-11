## 2025-02-14 - Prevent Reverse Tabnabbing
**Vulnerability:** External links with `target="_blank"` missing the `noopener` relation.
**Learning:** `rel="noreferrer"` was being used alone. While `noreferrer` also implies `noopener` in some modern browsers, explicitly declaring `rel="noopener noreferrer"` provides maximum defense-in-depth against malicious pages manipulating the `window.opener` object to launch phishing attacks or redirect users.
**Prevention:** Always use `rel="noopener noreferrer"` together for external links with `target="_blank"`.

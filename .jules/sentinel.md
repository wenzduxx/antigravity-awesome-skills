## 2024-05-01 - Missing noopener on external links
**Vulnerability:** External links (`target="_blank"`) only used `rel="noreferrer"` instead of `rel="noopener noreferrer"`.
**Learning:** While modern browsers often imply `noopener` when `noreferrer` is present (or simply when `target="_blank"` is used), explicitly declaring `noopener noreferrer` is a well-established security best practice to prevent reverse tabnabbing vulnerabilities (`window.opener` abuse) across the widest range of browser versions.
**Prevention:** Always use `rel="noopener noreferrer"` when opening untrusted external links with `target="_blank"`.

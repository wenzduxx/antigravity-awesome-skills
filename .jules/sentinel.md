## 2025-02-27 - Reverse Tabnabbing Vulnerability via target="_blank"
**Vulnerability:** External links (`target="_blank"`) using only `rel="noreferrer"` are vulnerable to reverse tabnabbing, allowing the new tab to access and potentially redirect the original window via `window.opener`.
**Learning:** React/JSX requires explicitly providing `rel="noopener noreferrer"` to fully secure external links against tabnabbing and data exposure, as simply adding `rel="noreferrer"` or omitting `rel="noopener"` might leave vectors open on some browsers.
**Prevention:** Always use `rel="noopener noreferrer"` proactively for any external link created with `target="_blank"`.

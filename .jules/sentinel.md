## 2024-05-26 - XSS Vulnerability in JSON-LD Injection
**Vulnerability:** XSS attack vector via unescaped JSON strings injected into `<script type="application/ld+json">` tags.
**Learning:** Browsers terminate script blocks upon encountering `</script>` even within a JSON string context, making JSON-LD an attack vector if the data contains unescaped HTML characters.
**Prevention:** Always escape HTML characters such as `<` (e.g., by appending `.replace(/</g, '\\u003c')` to `JSON.stringify()`) when injecting JSON data into `<script>` tags.

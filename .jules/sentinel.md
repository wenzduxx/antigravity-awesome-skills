## 2024-05-27 - Prevent XSS in JSON-LD Script Tags
**Vulnerability:** XSS vulnerability via script tag injection when serializing JSON data for application/ld+json.
**Learning:** Browsers terminate script blocks upon encountering `</script>` even within a JSON string context, allowing attackers to escape the script block and execute arbitrary code.
**Prevention:** Always escape HTML characters such as `<` (e.g., by appending `.replace(/</g, '\u003c')` to `JSON.stringify()`) when injecting serialized JSON data into `<script>` tags.

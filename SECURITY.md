# Security Policy

## Architecture Guarantees
- **Zero-Upload Local Execution:** Velopact's 56 browser tools execute PDF signing, OCR, HD background removal, SQL analytics, screen recording, and contract redline diffs 100% locally in-browser via WebAssembly and WebCrypto.
- **Zero AI Training:** Customer documents, contracts, images, and metadata are never used to train AI models.
- **MCP Transport Security:** `https://velopact.com/mcp` enforces strict `Origin` header validation (HTTP `403` on untrusted browser origins to prevent DNS-rebinding attacks) and stateless Streamable HTTP JSON-RPC 2.0 (`2025-11-25` / `2025-06-18`).
- **Tool Safety & Annotations:** All 32 MCP tools declare `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`, and `outputSchema`. Independently audited by Glimind (`safety: clear`, `100/100`).
- **Human-in-the-Loop Governance:** State-creating tools mint interactive review links (`/r/...`) rather than executing irreversible external sends without human approval.

## Reporting a Vulnerability
Please email `security@velopact.com` (also published at `https://velopact.com/.well-known/security.txt`) with reproduction steps. We acknowledge security reports within 24 hours.

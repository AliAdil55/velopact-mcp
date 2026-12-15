# Changelog

## 2.2.0 (2026-12-15)
- Milestone 30 sync: updated package metadata, Official MCP Registry `server.json` (added `/mcp/code` Streamable HTTP remote), Gemini CLI extension manifest, and Cline `llms-install.md` to **86 live Remote MCP tools**, **30 pay-per-outcome Ed25519 RaaS packs** (including Enterprise MSA & SLA Liability-Cap Scorer, EU CRA, EU DORA, Audit Evidence Freshness, Cloud FinOps, PCI-DSS 6.4.3, AI Model Licenses, and 72-Hour Breach Kit), and **97.2% Verifiable Code Mode** token savings (916 vs 33,059 tokens).
- Added official Cursor Marketplace plugin manifests (`.cursor-plugin/plugin.json` and `.cursor-plugin/mcp.json`).

## 2.1.0 (2026-12-11)
- Offline verifiable ZIP archive (W101 / v2): rebuilt bundled `sdk-bundle.mjs` from `@velopact/sign@1.1.0`; `velopact_local_archive` now writes the unified self-contained ZIP (`signed.pdf`, `archive.json` v2 with Ed25519 completion seal, `seal-keys.json`, offline `verify.html`, `README.txt`).

## 2.0.1 (2026-12-10)
- 1.0.0 reported sealValid=false for genuine sealed documents. Fixed. (Rebuilt bundled `sdk-bundle.mjs` from `@velopact/sign@1.0.1` so `velopact_local_download_signed`, `velopact_local_archive`, and `velopact_local_verify_file` read `publicJwk` from `/.well-known/velopact-seal.json`.)
- Added `additionalProperties: false` to all five local tool input schemas.

## 2.0.0 (2026-12-10)
- Added local zero-knowledge stdio MCP server mode (default for `npx -y velopact-mcp`) powered by `@velopact/sign` crypto with zero external runtime dependencies.
- Added 5 local tools: `velopact_local_create_room`, `velopact_local_status`, `velopact_local_download_signed`, `velopact_local_archive`, `velopact_local_verify_file`.
- Added local Markdown-to-PDF conversion so drafts are rendered and AES-256-GCM encrypted on the user's machine.
- Shared local key store with `velopact` CLI at `~/.velopact/rooms.json` (`0600`).
- Preserved v1 remote Streamable HTTP stdio bridge via `--remote` or `VELOPACT_MCP_MODE=remote`.
- Added MCPB v0.3 desktop extension `manifest.json` and updated `server.json` with npm `stdio` package metadata alongside the remote endpoint.

## 1.7.0
- Initial stdio-to-Streamable-HTTP bridge to `https://velopact.com/mcp`.

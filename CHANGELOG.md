# Changelog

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

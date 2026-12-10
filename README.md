# velopact-mcp (v2.0.0)

Local zero-knowledge MCP server for [Velopact](https://velopact.com/agents/local) (Node 20+, zero runtime npm dependencies).

Your AI agent reads a local PDF or Markdown draft on **your machine**, encrypts it with **AES-256-GCM** locally, uploads ciphertext only to Velopact, stores room keys locally in `~/.velopact/rooms.json` (`0600`), and returns the signing links for you to review and share.

> The file is read and encrypted on this machine. Velopact servers receive ciphertext only. The links contain the key: give them only to the user.

## What this server never does
- Never uploads plaintext PDFs or room keys to Velopact servers.
- Never signs documents on behalf of a human.
- Never emails or sends signing links automatically.
- Never reads files outside the `filePath` explicitly passed in a tool call, and never writes outside the `outputPath` passed in a download/archive call.

## Local Tools (5)

| Tool | Purpose | Annotations |
|---|---|---|
| `velopact_local_create_room` | Encrypt a local PDF or Markdown draft on this machine and create a Velopact signing room | `readOnlyHint: false`, `destructiveHint: false`, `openWorldHint: true` |
| `velopact_local_status` | Check live room and signer progress via `~/.velopact/rooms.json` | `readOnlyHint: true`, `openWorldHint: true` |
| `velopact_local_download_signed` | Download, decrypt, and verify a signed PDF to `outputPath` | `readOnlyHint: false`, `destructiveHint: false`, `openWorldHint: true` |
| `velopact_local_archive` | Download verified signed PDF + `.manifest.json` event chain | `readOnlyHint: false`, `destructiveHint: false`, `openWorldHint: true` |
| `velopact_local_verify_file` | Hash a local PDF locally and check the Velopact verification ledger | `readOnlyHint: true`, `openWorldHint: true` |

## One-line setup

- **Claude Code:** `claude mcp add velopact-local -- npx -y velopact-mcp` *(by docs)*
- **Codex CLI:** `codex mcp add velopact-local -- npx -y velopact-mcp` *(by docs)*
- **Cursor:** add `{ "command": "npx", "args": ["-y", "velopact-mcp"] }` under `mcpServers.velopact-local` in `.cursor/mcp.json` *(by docs)*
- **VS Code:** add `{ "type": "stdio", "command": "npx", "args": ["-y", "velopact-mcp"] }` under `servers.velopact-local` in `.vscode/mcp.json` *(by docs)*
- **Antigravity:** add `{ "command": "npx", "args": ["-y", "velopact-mcp"] }` in `mcp_config.json` *(by docs)*
- **Gemini CLI:** `gemini mcp add velopact-local npx -y velopact-mcp` *(by docs)*
- **Cline:** add `{ "command": "npx", "args": ["-y", "velopact-mcp"] }` in `cline_mcp_settings.json` *(by docs)*
- **Desktop one-click bundle (MCPB v0.3):** `manifest.json` is included in this package (`npx @anthropic-ai/mcpb pack . velopact-mcp.mcpb`).
- **Stdio JSON-RPC harness (Node 20+):** `node index.mjs` *(Tested)*

## Remote Bridge Mode (`--remote`)

Need the remote Streamable HTTP server (`https://velopact.com/mcp`, 12 core tools) over stdio instead? Run:

```bash
npx -y velopact-mcp --remote
```

## Optional Environment Variables

- `VELOPACT_API_KEY`: optional `vp_live_` account key for paid quotas and webhooks.
- `VELOPACT_STORE_PATH`: custom path for the local key store (defaults to `~/.velopact/rooms.json`).
- `VELOPACT_BASE_URL`: custom Velopact origin (defaults to `https://velopact.com`).
- `VELOPACT_MCP_MODE=remote`: enable v1 remote bridge mode without passing `--remote`.

## License

MIT

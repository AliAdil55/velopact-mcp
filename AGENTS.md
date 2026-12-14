# AGENTS.md — `velopact-mcp`

## Build & Verify
- Runtime: Node.js 20+ (zero runtime npm dependencies).
- Run tests: `node --test test/mcp.test.mjs`
- Run local stdio server: `node index.mjs`
- Run remote bridge: `node index.mjs --remote`

## Hard Boundaries (Never Violate)
- **Never** upload plaintext PDFs or `#k=` decryption keys to Velopact servers.
- **Never** add a tool that signs a document or emails signing links automatically (Rule N10).
- **Never** read or write files outside explicit `filePath` / `outputPath` tool arguments.

## Reference Vectors & Crypto
- Canonical protocol & test vectors live in `AliAdil55/velopact-sign-crypto` (`vectors.json`, `vectors-negative.json`, `PROTOCOL.md`).

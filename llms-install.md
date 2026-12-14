# Installing Velopact MCP Server (Cline & AI Coding Agents)

Connect Cline, Claude Code, Cursor, Windsurf, or VS Code Copilot to Velopact in one step.

## Option 1: Remote Streamable HTTP (Zero Local Install, No API Key)
- **Verifiable Code Mode (3 meta-tools, ~950 tokens covering all 67 tools & 11 RaaS packs + Ed25519 receipts):** `https://velopact.com/mcp/code`
- Core tools (11 tools, under 4,000 tokens): `https://velopact.com/mcp`
- Full catalog (67 tools including all 11 Velopact RaaS packs): `https://velopact.com/mcp/all`

```json
{
  "mcpServers": {
    "velopact": {
      "url": "https://velopact.com/mcp"
    }
  }
}
```

## Option 2: Local Zero-Knowledge Stdio Server (Node 20+)
Encrypts local PDFs and Markdown drafts with AES-256-GCM on your machine before upload:

```json
{
  "mcpServers": {
    "velopact-local": {
      "command": "npx",
      "args": ["-y", "velopact-mcp"]
    }
  }
}
```

## Included Pay-Per-Outcome RaaS Tools (/mcp/all)
- `velopact_raas_cyber_insurance_pack` (https://velopact.com/cyber-insurance-pack)
- `velopact_raas_eu_ai_act_pack` (https://velopact.com/eu-ai-act-pack)
- `velopact_audit_deal_clearance` (https://velopact.com/deal-clearance)
- `velopact_raas_ip_chain_of_title` (https://velopact.com/ip-chain-of-title)
- `velopact_raas_mcp_security_audit` (https://velopact.com/mcp-security-audit)
- `velopact_scan_renewal_traps` (https://velopact.com/renewal-killer)
- `velopact_raas_chargeback_proof_seal` (https://velopact.com/chargeback-proof)
- `velopact_raas_contract_diff_seal` (https://velopact.com/contract-diff-seal)
- `velopact_raas_hipaa_gdpr_pack` (https://velopact.com/hipaa-gdpr-pack)
- `velopact_raas_subprocessor_monitor` (https://velopact.com/subprocessor-monitor)
- `velopact_raas_sbom_license_audit` (https://velopact.com/sbom-license-audit)

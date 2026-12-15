# Installing Velopact MCP Server (Cline & AI Coding Agents)

Connect Cline, Claude Code, Cursor, Windsurf, or VS Code Copilot to Velopact in one step.

## Option 1: Remote Streamable HTTP (Zero Local Install, No API Key)
- **Verifiable Code Mode (3 meta-tools, ~916 tokens covering all 73 tools & 17 RaaS packs + Ed25519 receipts, 96.4% context reduction):** `https://velopact.com/mcp/code`
- Core tools (11 tools, under 4,000 tokens): `https://velopact.com/mcp`
- Full catalog (73 tools including all 17 Velopact RaaS packs): `https://velopact.com/mcp/all`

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
- `velopact_raas_wcag_vpat_pack` (https://velopact.com/wcag-vpat-pack)
- `velopact_raas_cipa_pixel_shield` (https://velopact.com/cipa-pixel-shield)
- `velopact_raas_dmarc_550_rescue` (https://velopact.com/dmarc-550-rescue)
- `velopact_raas_nda_redflag_scorer` (https://velopact.com/nda-redflag-scorer)
- `velopact_raas_ai_dlp_audit` (https://velopact.com/ai-dlp-audit)
- `velopact_raas_vendor_risk_kit` (https://velopact.com/vendor-risk-kit)

# velopact-mcp (v2.2.0)

[![Velopact MCP Security Audit A+ (95/100)](https://velopact.com/api/raas/mcp-badge?hash=95c270fbb2d600eaae377750fc803a58be3fd96340174427d7776fd7357825ab&grade=A%2B&score=95&label=Velopact%20MCP%20Audit)](https://velopact.com/verify?hash=95c270fbb2d600eaae377750fc803a58be3fd96340174427d7776fd7357825ab)
[![GitHub Marketplace: Velopact Cryptographic Audit](https://img.shields.io/badge/GitHub_Marketplace-Velopact_Audit_Action-111111?logo=githubactions)](https://github.com/marketplace/actions/velopact-cryptographic-audit)
[![Jsonry Verified MCP Server](https://img.shields.io/badge/Jsonry-Verified_MCP_Server_%2333_of_5622-0F766E)](https://jsonry.com/s/com.velopact/velopact-mcp)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-aliadil55-velopact-mcp-575d893d/badge.svg)](https://www.tensorblock.co/mcp/servers/github-aliadil55-velopact-mcp-575d893d)

Local zero-knowledge MCP server for [Velopact](https://velopact.com/agents/local) (Node 20+, zero runtime npm dependencies). Also exposes **86 live Remote MCP tools** at `https://velopact.com/mcp/all` (11 core tools at `https://velopact.com/mcp`, or **3 Verifiable Code Mode meta-tools** at `https://velopact.com/mcp/code` using ~916 tokens = **97.2% context reduction**) and **30 pay-per-outcome Ed25519 RaaS packs** at [https://velopact.com/raas](https://velopact.com/raas):

- **Enterprise MSA & SLA Liability-Cap Scorer ($79):** `https://velopact.com/msa-liability-scorer` (`velopact_raas_msa_liability_scorer`)
- **EU CRA Cyber Resilience Act Readiness & SBOM Pack ($149):** `https://velopact.com/eu-cra-pack` (`velopact_raas_eu_cra_pack`)
- **Security Audit Evidence Freshness & Policy Pack ($99):** `https://velopact.com/evidence-freshness-pack` (`velopact_raas_evidence_freshness_pack`)
- **Cloud FinOps & SaaS Seat-Waste Audit Seal ($49):** `https://velopact.com/saas-seat-waste-audit` (`velopact_raas_saas_seat_waste_audit`)
- **EU DORA ICT Third-Party Register & Resilience Pack ($149):** `https://velopact.com/dora-ict-register` (`velopact_raas_dora_ict_register`)
- **Brand & Domain Typosquatting / Phishing Radar Seal ($49):** `https://velopact.com/typosquatting-radar` (`velopact_raas_typosquatting_radar`)
- **Enterprise Data-Breach 72-Hour Notice & Clock Kit ($99):** `https://velopact.com/breach-notice-kit` (`velopact_raas_breach_notice_kit`)
- **PCI-DSS v4.0.1 Req 6.4.3 & 11.6.1 Script Integrity Shield ($149):** `https://velopact.com/pci-script-shield` (`velopact_raas_pci_script_shield`)
- **Open-Source AI Model & Dataset Commercial License Audit ($79):** `https://velopact.com/ai-model-license-audit` (`velopact_raas_ai_model_license_audit`)
- **SaaS Pricing & Enterprise Order-Form Margin Leak Auditor ($49):** `https://velopact.com/order-form-margin-audit` (`velopact_raas_order_form_margin_audit`)

- **Deterministic RFP Shredder & FAR/DFARS Compliance Matrix ($99):** `https://velopact.com/rfp-shredder` (`velopact_raas_rfp_shredder`)
- **EU E-Invoicing Validator — EN 16931 / Factur-X / ZUGFeRD ($49):** `https://velopact.com/eu-einvoice-validator` (`velopact_raas_eu_einvoice_validator`)
- **B2B Wire & Vendor Bank-Change Anti-BEC Verification Seal ($49):** `https://velopact.com/wire-bec-shield` (`velopact_raas_wire_bec_shield`)

- **NDA Red-Flag Scorer & Counter-Redline Seal ($29):** `https://velopact.com/nda-redflag-scorer` (`velopact_raas_nda_redflag_scorer`)
- **AI Prompt & Data-Leak DLP Audit ($79):** `https://velopact.com/ai-dlp-audit` (`velopact_raas_ai_dlp_audit`)
- **Third-Party Vendor Risk Assessment Kit ($99):** `https://velopact.com/vendor-risk-kit` (`velopact_raas_vendor_risk_kit`)
- **ADA / WCAG 2.2 AA & EU EAA Lawsuit-Shield + VPAT 2.5 Pack ($149):** `https://velopact.com/wcag-vpat-pack` (`velopact_raas_wcag_vpat_pack`)
- **CIPA / ECPA Tracking-Pixel & GPC Pre-Load Seal ($99):** `https://velopact.com/cipa-pixel-shield` (`velopact_raas_cipa_pixel_shield`)
- **Outlook 550 5.7.515 & Gmail/Yahoo Deliverability Rescue ($49):** `https://velopact.com/dmarc-550-rescue` (`velopact_raas_dmarc_550_rescue`)
- **Cyber Insurance Underwriting Pack ($149):** `https://velopact.com/cyber-insurance-pack` (`velopact_raas_cyber_insurance_pack`)
- **EU AI Act & ISO 42001 Readiness Pack ($149):** `https://velopact.com/eu-ai-act-pack` (`velopact_raas_eu_ai_act_pack`)
- **HIPAA / GDPR / BAA Data-Processing Readiness Pack ($149):** `https://velopact.com/hipaa-gdpr-pack` (`velopact_raas_hipaa_gdpr_pack`)
- **Pre-SOC 2 Enterprise Deal Clearance ($99):** `https://velopact.com/deal-clearance` (`velopact_audit_deal_clearance`)
- **Investor DD IP Chain-of-Title & PIIA Pack ($99):** `https://velopact.com/ip-chain-of-title` (`velopact_raas_ip_chain_of_title`)
- **MCP Server Security & Tool-Poisoning Audit + Badge ($79):** `https://velopact.com/mcp-security-audit` (`velopact_raas_mcp_security_audit`)
- **Open-Source SBOM & Copyleft License Risk Audit Pack ($79):** `https://velopact.com/sbom-license-audit` (`velopact_raas_sbom_license_audit`)
- **Subprocessor & Vendor Drift Monitor + 30-Day Notice Seal ($49):** `https://velopact.com/subprocessor-monitor` (`velopact_raas_subprocessor_monitor`)
- **SaaS Auto-Renewal Killer ($29):** `https://velopact.com/renewal-killer` (`velopact_scan_renewal_traps`)
- **Chargeback-Proof Delivery Seal - Visa CE 3.0 ($29):** `https://velopact.com/chargeback-proof` (`velopact_raas_chargeback_proof_seal`)
- **Silent Redline Contract Diff Seal ($19):** `https://velopact.com/contract-diff-seal` (`velopact_raas_contract_diff_seal`)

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

## Remote & Verifiable Code Mode (`--remote` / `--code-mode`)

- **Verifiable Code Mode (3 meta-tools, ~916 tokens for all 86 tools & 30 RaaS packs + Ed25519 receipts, 97.2% context reduction):**
  - Streamable HTTP: `https://velopact.com/mcp/code` (also supports Dual-Host ChatGPT/Claude SEP-1865 MCP Apps UI)
  - Stdio bridge: `npx -y velopact-mcp --code-mode`
- **Core Remote MCP (`https://velopact.com/mcp`, 11 core tools):** `npx -y velopact-mcp --remote`

## Docker (Reproducible Non-Root Image)

```bash
docker build -t velopact-mcp:2.2.0 .
docker run --rm -i velopact-mcp:2.2.0
```

## Optional Environment Variables

- `VELOPACT_API_KEY`: optional `vp_live_` account key for paid quotas and webhooks.
- `VELOPACT_STORE_PATH`: custom path for the local key store (defaults to `~/.velopact/rooms.json`).
- `VELOPACT_BASE_URL`: custom Velopact origin (defaults to `https://velopact.com`).
- `VELOPACT_MCP_MODE=remote`: enable v1 remote bridge mode without passing `--remote`.

## License

MIT

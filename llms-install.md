# Installing Velopact MCP Server (Cline, Cursor & AI Coding Agents)

Connect Cline, Claude Code, Cursor, Windsurf, Codex, or VS Code Copilot to Velopact in one step (no API key required).

## Option 1: Verifiable Code Mode Remote Streamable HTTP (Recommended — 97.2% Less Context)
- **Verifiable Code Mode (3 meta-tools, ~916 tokens covering all 86 tools & 30 Ed25519 RaaS packs + Ed25519 receipts, 97.2% context reduction):** `https://velopact.com/mcp/code`
- Core tools (11 tools, under 4,000 tokens): `https://velopact.com/mcp`
- Full catalog (86 tools including all 30 Velopact RaaS packs + Dual-Host SEP-1865 MCP Apps UI): `https://velopact.com/mcp/all`

```json
{
  "mcpServers": {
    "velopact-code": {
      "url": "https://velopact.com/mcp/code"
    }
  }
}
```

## Option 2: Local Zero-Knowledge Stdio Server (Node 20+, Zero Runtime Dependencies)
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

Or run the Code Mode stdio bridge locally:
`npx -y velopact-mcp --code-mode`

## All 30 Pay-Per-Outcome Ed25519 RaaS Packs (https://velopact.com/raas)
1. `velopact_raas_msa_liability_scorer` — Enterprise MSA & SLA Liability-Cap Scorer ($79)
2. `velopact_raas_eu_cra_pack` — EU CRA Cyber Resilience Act Pack ($149)
3. `velopact_raas_evidence_freshness_pack` — Security Audit Evidence Freshness Calendar ($99)
4. `velopact_raas_saas_seat_waste_audit` — Cloud FinOps & SaaS Seat-Waste Audit ($49)
5. `velopact_raas_dora_ict_register` — EU DORA ICT Third-Party Register ($149)
6. `velopact_raas_typosquatting_radar` — Brand Typosquatting & Phishing Radar ($49)
7. `velopact_raas_breach_notice_kit` — Enterprise Data-Breach 72-Hour Notice Kit ($99)
8. `velopact_raas_pci_script_shield` — PCI-DSS 6.4.3 & 11.6.1 Script Shield ($149)
9. `velopact_raas_ai_model_license_audit` — AI Model & Dataset Commercial License Audit ($79)
10. `velopact_raas_order_form_margin_audit` — SaaS Order-Form Margin Leak Auditor ($49)
11. `velopact_raas_rfp_shredder` — Deterministic RFP Shredder & FAR/DFARS Matrix ($99)
12. `velopact_raas_eu_einvoice_validator` — EU E-Invoice EN 16931 / Factur-X Validator ($49)
13. `velopact_raas_wire_bec_shield` — B2B Wire & Bank-Change Anti-BEC Seal ($49)
14. `velopact_raas_nda_redflag_scorer` — NDA Red-Flag Scorer & Counter-Redline ($29)
15. `velopact_raas_ai_dlp_audit` — AI Prompt & Data-Leak DLP Audit ($79)
16. `velopact_raas_vendor_risk_kit` — Third-Party Vendor Risk Assessment Kit ($99)
17. `velopact_raas_wcag_vpat_pack` — ADA / WCAG 2.2 AA & EU EAA + VPAT 2.5 Pack ($149)
18. `velopact_raas_cipa_pixel_shield` — CIPA / ECPA Tracking-Pixel & GPC Seal ($99)
19. `velopact_raas_dmarc_550_rescue` — Outlook 550 5.7.515 & DMARC Rescue ($49)
20. `velopact_raas_cyber_insurance_pack` — Cyber Insurance Underwriting Pack ($149)
21. `velopact_raas_eu_ai_act_pack` — EU AI Act & ISO 42001 Readiness Pack ($149)
22. `velopact_raas_hipaa_gdpr_pack` — HIPAA / GDPR / BAA Readiness Pack ($149)
23. `velopact_audit_deal_clearance` — Pre-SOC 2 Enterprise Deal Clearance ($99)
24. `velopact_raas_ip_chain_of_title` — Investor DD IP Chain-of-Title & PIIA Pack ($99)
25. `velopact_raas_mcp_security_audit` — MCP Server Security & Tool-Poisoning Audit ($79)
26. `velopact_raas_sbom_license_audit` — Open-Source SBOM & Copyleft License Audit ($79)
27. `velopact_raas_subprocessor_monitor` — Subprocessor Drift & 30-Day Notice Seal ($49)
28. `velopact_scan_renewal_traps` — SaaS Auto-Renewal Killer ($29)
29. `velopact_raas_chargeback_proof_seal` — Chargeback-Proof Delivery Seal ($29)
30. `velopact_raas_contract_diff_seal` — Silent Redline Contract Diff Seal ($19)

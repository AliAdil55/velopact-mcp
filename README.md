# Velopact MCP Server (`velopact-mcp`)

[![MCP Live Health](https://github.com/AliAdil55/velopact-mcp/actions/workflows/mcp-health.yml/badge.svg)](https://github.com/AliAdil55/velopact-mcp/actions/workflows/mcp-health.yml)
[![MCP server status](https://glimind.com/badge/mcp-registry%2Fcom.velopact%2Fvelopact-mcp.svg)](https://glimind.com/server/mcp-registry%2Fcom.velopact%2Fvelopact-mcp?ref=badge)
[![Velopact MCP connector](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp)

Give **Claude, ChatGPT, Codex, Cursor, Windsurf, Cline, and Gemini** real business & developer infrastructure hands with **38 fully annotated deterministic tools**, **12 Production Cloudflare Edge REST APIs**, and **4 executive workflow prompts** powered by [Velopact](https://velopact.com) (105+-in-1 Local-First Business OS on Cloudflare Edge).

> **Velopact for Startups (No VC Required):** Early-stage startups (bootstrapped, pre-seed, seed, or accelerator under `$1M ARR`) get **12 months of Velopact Scale (`$2,388` value, 35 seats, all 105+ tools) + 100,000 free Edge API & MCP credits** at [velopact.com/startups](https://velopact.com/startups). Accelerators & VCs can reserve fast-track codes at [velopact.com/startups/partners](https://velopact.com/startups/partners).

- **Live Remote MCP Endpoint (Zero Install):** `https://velopact.com/mcp` (Streamable HTTP JSON-RPC 2.0, **`2025-11-25` / `2025-06-18`**, `outputSchema` + `structuredContent`, strict `Origin` protection, Glimind **A 96/100**)
- **Startup Grant Program (`$2,388` + 100k Credits):** [velopact.com/startups](https://velopact.com/startups)
- **Personal Account Dashboard & API Console:** [velopact.com/dashboard](https://velopact.com/dashboard)
- **Live Playground & Config Generator:** [velopact.com/developers](https://velopact.com/developers)
- **Autonomous Deal-to-Cash AI Agent:** [velopact.com/agent](https://velopact.com/agent)
- **Modular Custom Stack Builder:** [velopact.com/build-your-plan](https://velopact.com/build-your-plan)
- **OpenAPI 3.1 Spec:** [velopact.com/api/openapi.json](https://velopact.com/api/openapi.json)
- **Enterprise Security & Zero-Retention Architecture:** [velopact.com/security](https://velopact.com/security)
- **AI Docs (`llms.txt`):** [velopact.com/llms.txt](https://velopact.com/llms.txt)

---

## Connect in 10 Seconds

### Option 1: Remote Streamable HTTP (Claude, Codex, Cursor, Windsurf, ChatGPT MCP)
```json
{
  "mcpServers": {
    "velopact": {
      "type": "http",
      "url": "https://velopact.com/mcp"
    }
  }
}
```

### Option 2: Local `stdio` Bridge via `npx` (Zero Dependencies)
```json
{
  "mcpServers": {
    "velopact": {
      "command": "npx",
      "args": ["-y", "velopact-mcp"]
    }
  }
}
```

---

## 38 Deterministic Business & Startup Infrastructure Tools (100% Annotated)

| # | Tool Name | What It Does |
|---|---|---|
| 1 | `velopact_list_products` | Search and filter all 56+ Velopact Business OS tools across 8 departments |
| 2 | `velopact_create_deal_room` | Create a live zero-login Client Deal Room portal (`/r/<id>`) |
| 3 | `velopact_create_proposal` | Create an interactive quote approval room (`/r/<id>`) |
| 4 | `velopact_create_signing_room` | Create a zero-login PDF signing room with ESIGN/eIDAS SHA-256 audit log |
| 5 | `velopact_create_onboarding_form` | Create a zero-login client intake form (`/r/<id>`) |
| 6 | `velopact_create_booking_link` | Create a scheduling link with automatic `.ICS` calendar invites |
| 7 | `velopact_create_testimonial_link` | Create a client testimonial collection link (`/r/<id>`) |
| 8 | `velopact_get_room_status` | Query live status, UTC audit timestamps, certificate ID, and SHA-256 hash |
| 9 | `velopact_create_short_link` | Create a sub-20ms Cloudflare Edge `/s/<code>` short link with UTM tracking |
| 10 | `velopact_get_short_links` | Inspect live click counts and visitor countries across short links |
| 11 | `velopact_register_doc_hash` | Zero-Retention proof-of-existence notarization (64-char SHA-256 only) |
| 12 | `velopact_verify_doc_hash` | Verify whether a SHA-256 file fingerprint matches a sealed record |
| 13 | `velopact_diff_contracts` | Deterministic word-level contract redline diff without LLM hallucination |
| 14 | `velopact_analyze_contract_risks` | Deterministic scanner for auto-renewals, opt-out cutoffs, uncapped liability, and IP traps |
| 15 | `velopact_calculate_unit_economics` | Deterministic margin, VAT, payment fee, CAC, and break-even calculator |
| 16 | `velopact_generate_legal_draft` | Generate clean informational NDA, MSA, Contractor, or IP Assignment drafts |
| 17 | `velopact_generate_policy_pack` | Generate Privacy Policy, Terms of Service, and Refund Policy drafts |
| 18 | `velopact_draft_overdue_followup` | Calculate exact late-fee accrual and draft polite, firm, or final reminders |
| 19 | `velopact_build_utm_url` | Build clean campaign-tagged URLs with deterministic UTM parameters |
| 20 | `velopact_audit_prose_voice` | Stylometric readability and robotic phrasing audit for editorial polish |
| 21 | `velopact_create_tracked_deck` | DocSend replacement: mint an email-gated tracked Pitch Deck & Investor Data Room (`/r/<id>`) |
| 22 | `velopact_create_trust_center` | Vanta-Lite: publish a live Public Trust Center (SOC 2, ISO 27001, GDPR, UAE PDPL) |
| 23 | `velopact_audit_email_dns` | Live DNS-over-HTTPS MX, SPF, DKIM, and DMARC deliverability auditor (0-100 score) |
| 24 | `velopact_audit_geo_readiness` | Live AI-Search / GEO readiness auditor (SSR HTML, H1, tables, JSON-LD, AI bots) |
| 25 | `velopact_scrub_pii_data` | Deterministic zero-leakage PII anonymizer masking emails, phones, cards, IBANs, and SSNs |
| 26 | `velopact_calculate_uae_vat_invoice` | Multi-region UAE 5% VAT, UK 20% VAT, EU reverse-charge & bilingual EN/AR invoice math |
| 27 | `velopact_render_chart_svg` | Deterministic publication-ready monochrome & emerald SVG bar chart renderer |
| 28 | `velopact_render_diagram_svg` | Deterministic horizontal SVG workflow & architecture diagram renderer |
| 29 | `velopact_generate_pitch_deck` | Generate a structured 8-slide investor or enterprise sales pitch deck outline |
| 30 | `velopact_generate_excel_csv` | Generate clean RFC-4180 CSV spreadsheets with optional SUM/AVG Excel formula rows |
| 31 | `velopact_convert_html_to_markdown` | Convert raw HTML snippets or pages into token-efficient Markdown for agents |
| 32 | `velopact_run_deal_recipe` | Tool #105+ Autonomous Recipe: risk audit + VAT math + SHA-256 + live Cloudflare D1 Deal Room |
| 33 | `velopact_verify_email_deliverability` | Live Cloudflare DoH MX/SPF/DMARC check + 50+ disposable email blocker (ZeroBounce replacement) |
| 34 | `velopact_audit_ssl_security_headers` | Audit HTTPS TLS, HSTS preload, CSP, X-Frame-Options, CORS & `security.txt` (A+ to D grade) |
| 35 | `velopact_unfurl_opengraph_preview` | Extract rich link preview metadata (`og:title`, `description`, `og:image`, favicon, canonical) |
| 36 | `velopact_sign_verify_webhook` | Stripe-compatible HMAC-SHA256 webhook signer & constant-time verifier with replay check |
| 37 | `velopact_check_edge_geo_context` | Real-time Cloudflare Edge geolocation, localized currency, EU/GDPR flag & VAT check |
| 38 | `velopact_startup_grant_program` | Official details & eligibility for Velopact for Startups (`$2,388` Scale + 100,000 API credits free) |

### 4 Executive MCP Prompts (`prompts/list`)
- `deal_to_cash_dubai_uae` — End-to-end DIFC / UAE deal flow with 5% VAT, risk scan & live Deal Room
- `agency_saas_stack_audit` — Quantify per-seat SaaS savings against Velopact Flat Team ($288/yr)
- `domain_deliverability_and_geo_audit` — Full DNS (MX/SPF/DKIM/DMARC) + AI-Search GEO audit
- `investor_data_room_launch` — Launch a tracked pitch deck + public Trust Center in one flow

### Structured MCP Resources
- `velopact://catalog` (All 56+ products + replaced legacy SaaS benchmarks)
- `velopact://pricing` ($0 local forever · $1-$3 modular · $7/mo Solo · $24/mo Flat Team for up to 10 teammates)
- `velopact://security` (Zero AI training, local WASM/WebCrypto, AES-256-GCM burn-after-reading secrets, Human-in-the-Loop approvals)

## License
MIT © [Velopact](https://velopact.com)

## Glama MCP Listing

Browse Velopact's 32 tools, inspect quality scores, or test live with MCP Inspector on [Glama](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp):

[![Velopact MCP connector](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp)

## Focused MCP Tool Packs (Zero Context Bloat for Cursor & Claude)
- Full 44-tool suite: `https://velopact.com/mcp`
- AI Security & Dev Pack (12 tools — AI Guard, OSV CVE Scan, Feature Flags, Webhook Bins): `https://velopact.com/mcp?pack=ai`
- Startup Growth & Pricing Pack (12 tools — PPP+VAT, Dynamic OG Cards, Short Links, GEO): `https://velopact.com/mcp?pack=growth`
- Commercial Deals & Signing Pack (12 tools — Deal Rooms, Proposals, e-Sign, SHA-256): `https://velopact.com/mcp?pack=deals`

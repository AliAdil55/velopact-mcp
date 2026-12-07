## [1.5.0] - 2026-12-07
### Added
- **6 New AI & Startup Infrastructure MCP Tools (44 total):**
  - `velopact_ai_prompt_guard` — Sub-10ms Prompt Injection & PII Firewall + GPT-4o/Claude/Gemini token cost estimator.
  - `velopact_scan_dependency_cves` — Real-time Google OSV.dev CVE vulnerability scanner for npm/PyPI/Go/crates.io.
  - `velopact_calculate_ppp_vat_pricing` — Live ECB FX + 24-country VAT/GST + PPP localized SaaS pricing calculator.
  - `velopact_generate_og_card_url` — Instant 1200x630 monochrome SVG social card URL generator.
  - `velopact_evaluate_feature_flags` — Deterministic SHA-256 percentage rollout feature flag evaluator.
  - `velopact_create_webhook_bin` — Live webhook receiver & payload inspector endpoint creator (`/wh/<id>`).
- **Domain-Scoped MCP Packs:** Connect focused 12-tool packs via `/mcp?pack=ai`, `/mcp?pack=growth`, or `/mcp?pack=deals` for ultra-low agent token overhead.
- **Velopact for Startups Grant Upgraded:** $2,388 Scale OS (12 months free, 35 seats, 105+ tools) + 100,000 Edge API & MCP credits ($4,188+ combined value, zero VC required).

# Changelog

## [1.3.0] - 2026-12-07
### Added
- Upgraded MCP protocol support to `2025-11-25` (plus `2025-06-18`, `2025-03-26`, `2024-11-05`).
- Expanded from 20 to **32 deterministic business tools** (113 parameters, 100% described):
  - `velopact_create_tracked_deck` (DocSend replacement)
  - `velopact_create_trust_center` (Vanta-Lite SOC 2 / ISO 27001 / GDPR / UAE PDPL)
  - `velopact_audit_email_dns` (Live DoH MX/SPF/DKIM/DMARC auditor)
  - `velopact_audit_geo_readiness` (AI-Search / GEO readiness auditor)
  - `velopact_scrub_pii_data` (Zero-leakage PII anonymizer)
  - `velopact_calculate_uae_vat_invoice` (UAE 5% / UK 20% / EU VAT & EN/AR math)
  - `velopact_render_chart_svg` & `velopact_render_diagram_svg`
  - `velopact_generate_pitch_deck`, `velopact_generate_excel_csv`, `velopact_convert_html_to_markdown`
  - `velopact_run_deal_recipe` (Tool #101 Autonomous Deal-to-Cash Recipe)
- Added `outputSchema`, `structuredContent`, and full tool annotations (`readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`) across all 32 tools.
- Added 4 executive workflow prompts (`prompts/list` & `prompts/get`).
- Added strict MCP `Origin` header validation (DNS-rebinding protection) and stateless Streamable HTTP transport.
- Verified by Glimind live audit: **96/100 (A)**, `0` errors, `0` warnings, `100/100` across schema, docs, safety, efficiency, compatibility, protocol, and reliability.

## [1.0.0] - 2026-12-06
- Initial public release of `velopact-mcp` stdio-to-Streamable-HTTP bridge with 20 deterministic business tools and Official MCP Registry listing (`com.velopact/velopact-mcp`).

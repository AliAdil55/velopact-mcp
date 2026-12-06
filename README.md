# Velopact MCP Server (`velopact-mcp`)

Give **Claude, ChatGPT, Cursor, Windsurf, Cline, and Gemini** real business execution hands with **20 deterministic tools** powered by [Velopact](https://velopact.com) (40-in-1 Local-First Business OS on Cloudflare Edge).

- **Live Remote MCP Endpoint (Zero Install):** `https://velopact.com/mcp` (Streamable HTTP JSON-RPC 2.0, `2025-03-26`)
- **Live Playground & Config Generator:** [velopact.com/developers](https://velopact.com/developers)
- **OpenAPI 3.1 Spec:** [velopact.com/api/openapi.json](https://velopact.com/api/openapi.json)
- **Enterprise Security & Zero-Retention Architecture:** [velopact.com/security](https://velopact.com/security)
- **AI Docs (`llms.txt`):** [velopact.com/llms.txt](https://velopact.com/llms.txt)

---

## Connect in 10 Seconds

### Option 1: Remote Streamable HTTP (Claude, Cursor, Windsurf, ChatGPT MCP)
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

## 20 Deterministic Business Tools

| # | Tool Name | What It Does |
|---|---|---|
| 1 | `velopact_list_products` | Search and filter all 40 Velopact Business OS tools by department or keyword |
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

### Structured MCP Resources
- `velopact://catalog` (All 40 products + replaced legacy SaaS benchmarks)
- `velopact://pricing` ($0 local forever · $7/mo Solo · $24/mo Flat Team for up to 10 teammates)
- `velopact://security` (Zero AI training, local WASM/WebCrypto, AES-256-GCM burn-after-reading secrets, Human-in-the-Loop approvals)

## License
MIT © [Velopact](https://velopact.com)

## Glama MCP Listing

Browse Velopact's 20 tools, inspect quality scores, or test live with MCP Inspector on [Glama](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp):

[![Velopact MCP connector](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.velopact/velopact-mcp)

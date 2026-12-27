# FilingSignal — All-in-One SEC EDGAR API & 13-Tool MCP Server (`v1.4`, npm `1.4.3`)

![Ours - FilingSignal v1.4.3 Head-to-Head SEC EDGAR Benchmark](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/sec-edgar-v143-comparison.png)

[![yun87457-web/sec-edgar-funding-insider-mcp MCP server](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp/badges/score.svg)](https://glama.ai/mcp/servers/yun87457-web/sec-edgar-funding-insider-mcp)

Browserless Go SEC EDGAR engine (`256 MB` RAM default, `$0` start fee, `$0.20/1K` Free / `$0.14/1K` Gold+, `$0` on empty/filtered) unifying **11 SEC EDGAR intelligence modes** and **13 Streamable HTTP MCP tools**: all SEC filings (`10-K`, `10-Q`, `S-1` IPO, `DEF 14A`, `20-F`, `6-K`) with round-robin multi-ticker & full-text search, TOC-filtered 10-K/10-Q narrative sections & overlapping RAG chunks, deterministic Year-over-Year `Item 1A` Risk Factor Diff (`$0` LLM), all-US XBRL Frames stock screener (`~4,500+` companies merging multiple GAAP revenue tags), normalized 3-statement XBRL financials (10-K + standalone quarterly FCF), SPV/REIT-filtered Form D startup funding leads, VWAP Form 4 insider trades & multi-executive cluster buys, Form 8-K events with `EX-99.1` press releases, Schedule 13D/13G activist stakes, and 48 MB streaming Form 13F-HR institutional portfolios (`$6.79T` BlackRock in `2.5s`).

## Direct Access Links

- **Apify Store (Batch + Standby + 25,000 Free Filings/mo):** https://apify.com/spiky_closet/sec-funding-insider-mcp
- **RapidAPI Hub (REST API, Free Plan):** https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api
- **Interactive Explorer:** https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/
- **GitHub Showcase:** https://github.com/yun87457-web/sec-edgar-funding-insider-mcp
- **Official MCP Registry:** `io.github.yun87457-web/sec-edgar-funding-insider-mcp`
- **npm (`stdio`):** `npx -y filingsignal-sec-edgar-mcp`
- **Video Demo:** https://youtu.be/OqJYYcRUYWg

## Copy-Paste AI Coding Prompts

### Connect via MCP (Claude Code, Cursor, Codex, VS Code)

```text
Integrate FilingSignal SEC EDGAR MCP (https://apify.com/spiky_closet/sec-funding-insider-mcp).
Endpoint: https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" (or stdio: npx -y filingsignal-sec-edgar-mcp).
Wire its 13 tools: search_sec_filings, extract_filing_sections, diff_risk_factors, screen_xbrl_companies, get_company_financials, search_startup_funding, search_insider_trades, find_insider_cluster_buys, search_corporate_events, search_activist_stakes, search_13f_holdings, get_company_sec_dossier, and get_filing_document. Read APIFY_TOKEN from env vars.
```

### Connect via REST / Apify Batch API (Python, Node, Lovable, ChatGPT)

```text
Wire SEC EDGAR intelligence using FilingSignal (https://apify.com/spiky_closet/sec-funding-insider-mcp).
Realtime GET (Bearer ${APIFY_TOKEN}):
- https://spiky-closet--sec-funding-insider-mcp.apify.actor/filings?tickers=NVDA,AAPL,MSFT&forms=10-K,10-Q,DEF%2014A&maxResults=15
- https://spiky-closet--sec-funding-insider-mcp.apify.actor/sections?tickers=NVDA,AAPL&forms=10-K&targetSections=item_1,item_1a,item_7&chunkSize=1500
- https://spiky-closet--sec-funding-insider-mcp.apify.actor/risk-diff?tickers=NVDA,AAPL,MSFT&maxDiffItems=5
- https://spiky-closet--sec-funding-insider-mcp.apify.actor/screener?metric=revenue&period=CY2025&maxResults=20
- https://spiky-closet--sec-funding-insider-mcp.apify.actor/ticker/NVDA
Batch Actor: spiky_closet/sec-funding-insider-mcp across all 11 modes (filings, sections, risk_diff, screener, financials, funding, insiders, clusters, events, activist, holdings) with onlyNewFilings: true for incremental schedules.
```

## Head-to-Head Benchmark (`Ours - FilingSignal v1.4.3`, Dec 24–25, 2026)

- **5-Ticker `10-K / 10-Q / DEF 14A` (15 rows):** **`1.7s`** (`2.9 MB` RAM, `5/5` tickers balanced) vs `constructive_calm` `5.5s` (`50.5 MB`, NVDA only) & `autofacts` `4.4s` (`57.4 MB`, NVDA only).
- **3-Ticker 10-K Sections & RAG Chunks (`NVDA, AAPL, TSLA`):** **`3.5s`** (`32.5 MB`, `3/3` tickers, `71` chunks, `0` TOC leaks) vs `autofacts` `3.8s` (`131.7 MB`, NVDA only).
- **YoY 10-K `Item 1A` Risk Factor Diff (`NVDA, AAPL, TSLA`):** **`2.4s`** (`29.5 MB`, `$0` LLM cost across 6 full 10-Ks).
- **All-US Revenue Screener (`CY2025` Top 20):** **`2.6s`** (`2.3 MB`, `#1 AMZN` + `#2 WMT` + `#4 AAPL` + `#6 GOOGL` + tickers) vs `autofacts` `4.1s` (`46.2 MB`, missed AMZN & AAPL, `ticker: null`).
- **5-Ticker Form 4 Insiders & XBRL Financials:** **`3.7s`** (`4/4` active tickers, VWAP + footnote prices) & **`1.7s`** (`8.6 MB`, 4y 10-K + standalone Q3 FCF + YoY).
- **Form D Startups (30 rows) & Mega-Fund 13F-HR:** **`100%` pure startups (`30/30`, `0` SPV/REIT/dup)** and **`$6.79T` BlackRock (`23.4 MB`, `5,805` positions) in `2.5s`** (`61 MB` RAM), plus **13-tool Standby MCP (`0.09–1.4s`)**.

## MCP Tools (13 Tools — Streamable HTTP & `stdio`)

Endpoint: `https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp`

| Tool | Description |
|---|---|
| `search_sec_filings` | Search ANY SEC form (`10-K`, `10-Q`, `S-1`, `DEF 14A`, `20-F`, `6-K`) across 1–50 tickers or full-text EFTS search. |
| `extract_filing_sections` | Extract TOC-filtered `Item 1`, `Item 1A`, `Item 1C`, `Item 7`, `10-Q` sections + overlapping UTF-8 safe RAG chunks. |
| `diff_risk_factors` | Deterministic YoY 10-K `Item 1A` Risk Factor Diff (added/modified/removed risks at `$0` LLM cost). |
| `screen_xbrl_companies` | Cross-company US stock screener via SEC XBRL Frames (`revenue`, `net_income`, `rd`, `assets`, `cash`, `debt`, `ocf`, `capex`, `eps`). |
| `get_company_financials` | Normalized XBRL 3-statement annual history (10-K) + standalone quarterly cash flow & FCF (10-Q). |
| `search_startup_funding` | SPV/REIT-filtered Form D startup funding rounds with `sortBy`, `entityTypes`, `states`, `industries`, `ceoName`, `signerName`. |
| `search_insider_trades` | Form 4 open-market buys/sells with VWAP consolidation, joint-filer dedup, footnote price recovery, `exclude10b51`, `cSuiteOnly`. |
| `find_insider_cluster_buys` | Multi-insider open-market cluster buys (`minBuyers >= 2`, `netBuyOnly: true`, cross-filing D/I anti-gaming dedup). |
| `search_corporate_events` | Form 8-K events (all 33 items including rare `1.05` Cybersecurity & `2.05` Layoffs) with concurrent `EX-99.1` extraction. |
| `search_activist_stakes` | Schedule `13D` activist stakes (with Item 4 Purpose) and `13G` passive 5%+ stakes enriched with ticker & exchange. |
| `search_13f_holdings` | Quarterly `13F-HR` institutional equity portfolios (48 MB streaming XML, CUSIP consolidation, `holdingQuery`). |
| `get_company_sec_dossier` | Single-call ticker/CIK dossier combining XBRL financials, recent 8-K events, and consolidated Form 4 trades. |
| `get_filing_document` | Fetch and clean any SEC filing or `EX-99.1` exhibit with auto-CIK recovery into agent-safe text. |

## Quick Setup

### Remote Streamable HTTP
```json
{
  "mcpServers": {
    "filingsignal-sec-edgar": {
      "url": "https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

### Local `npx` (`stdio`)
```json
{
  "mcpServers": {
    "filingsignal-sec-edgar": {
      "command": "npx",
      "args": ["-y", "filingsignal-sec-edgar-mcp"]
    }
  }
}
```

## n8n Workflow Template

Import [`n8n-template.json`](./n8n-template.json) into n8n to run an automated SPV-filtered SEC Form D startup funding monitor with `$1M+` round filtering and Slack alerts.

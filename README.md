# FilingSignal — All-in-One SEC EDGAR API & 13-Tool MCP Server (`v1.4.3`)

![Ours - FilingSignal v1.4.3 Head-to-Head SEC EDGAR Benchmark](https://raw.githubusercontent.com/yun87457-web/adpulse-mcp-servers/main/assets/benchmarks/sec-edgar-v143-comparison.png)

Extract **11 official SEC EDGAR intelligence feeds** in one browserless, low-memory Go Actor (`256 MB` RAM default, `$0` start fee): **all SEC filings (`10-K`, `10-Q`, `S-1` IPO, `DEF 14A`, `20-F`, `6-K`)**, **10-K/10-Q narrative sections & RAG chunks (`Item 1`, `Item 1A`, `Item 7`)**, **deterministic Year-over-Year `Item 1A` Risk Factor Diff (`$0` LLM)**, **all-US XBRL financial screener (`~4,500+` companies in 1 call)**, **normalized 3-statement XBRL financials (10-K + standalone quarterly FCF)**, **SPV-filtered US startup Form D funding rounds**, **VWAP-consolidated Form 4 insider trades & multi-executive cluster buys**, **Form 8-K events with `EX-99.1` press releases**, **Schedule 13D/13G activist 5%+ stakes**, and **streaming Form 13F-HR institutional portfolios** (including `$6.79T` BlackRock in `2.5s`).

Supports **Apify Batch runs, Schedules, Webhooks, real-time Standby REST API, and a 13-tool Streamable HTTP MCP Server (`/mcp`)** with zero headless browsers, zero API keys, and zero proxy fees.

## Direct Access Links

- **Apify Store (Batch + Standby + 25,000 Free Filings/mo):** [apify.com/spiky_closet/sec-funding-insider-mcp](https://apify.com/spiky_closet/sec-funding-insider-mcp)
- **RapidAPI Hub (REST API, Free Plan):** [rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api)
- **Interactive Explorer:** [yun87457-web.github.io/sec-edgar-funding-insider-mcp](https://yun87457-web.github.io/sec-edgar-funding-insider-mcp/)
- **GitHub Showcase:** [github.com/yun87457-web/sec-edgar-funding-insider-mcp](https://github.com/yun87457-web/sec-edgar-funding-insider-mcp)
- **Official MCP Registry:** `io.github.yun87457-web/sec-edgar-funding-insider-mcp` · **npm (`stdio`):** `npx -y filingsignal-sec-edgar-mcp`
- **Video Walkthrough:** [SEC EDGAR API & MCP Tutorial](https://youtu.be/OqJYYcRUYWg)

---

## Copy-Paste AI Coding Prompts

### Connect via MCP (Claude Code, Cursor, Codex, VS Code)

```text
Integrate FilingSignal SEC EDGAR MCP (https://apify.com/spiky_closet/sec-funding-insider-mcp).
Endpoint: https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp with header "Authorization: Bearer ${APIFY_TOKEN}" (or stdio: npx -y filingsignal-sec-edgar-mcp).
Use the 13 tools: search_sec_filings, extract_filing_sections, diff_risk_factors, screen_xbrl_companies, get_company_financials, search_startup_funding, search_insider_trades, find_insider_cluster_buys, search_corporate_events, search_activist_stakes, search_13f_holdings, get_company_sec_dossier, and get_filing_document. Read APIFY_TOKEN from environment variables.
```

### Connect via REST / Apify Batch API (Python, Node, Lovable, ChatGPT)

```text
Wire SEC EDGAR intelligence using FilingSignal (https://apify.com/spiky_closet/sec-funding-insider-mcp).
Realtime Standby REST (Bearer ${APIFY_TOKEN}):
- GET https://spiky-closet--sec-funding-insider-mcp.apify.actor/filings?tickers=NVDA,AAPL,MSFT&forms=10-K,10-Q,DEF%2014A&maxResults=15
- GET https://spiky-closet--sec-funding-insider-mcp.apify.actor/sections?tickers=NVDA,AAPL&forms=10-K&targetSections=item_1,item_1a,item_7&chunkSize=1500
- GET https://spiky-closet--sec-funding-insider-mcp.apify.actor/risk-diff?tickers=NVDA,AAPL,MSFT&maxDiffItems=5
- GET https://spiky-closet--sec-funding-insider-mcp.apify.actor/screener?metric=revenue&period=CY2025&maxResults=20
- GET https://spiky-closet--sec-funding-insider-mcp.apify.actor/ticker/NVDA
Batch Actor: spiky_closet/sec-funding-insider-mcp supporting mode = filings | sections | risk_diff | screener | financials | funding | insiders | clusters | events | activist | holdings, with onlyNewFilings: true for incremental daily schedules.
```

---

## Head-to-Head Benchmark (`Ours - FilingSignal v1.4.3`, Dec 24–25, 2026)

Identical cold-start Apify Batch queries against named SEC EDGAR Apify actors:

- **5-Ticker `10-K / 10-Q / DEF 14A` (`NVDA..META`, 15 rows):** **`1.7s`** (`1.3s` run, `2.9 MB` RAM, **5/5 tickers balanced**) vs `constructive_calm` `5.5s` (`50.5 MB`, NVDA only) and `autofacts` `4.4s` (`57.4 MB`, NVDA only).
- **3-Ticker 10-K Sections & RAG Chunks (`NVDA, AAPL, TSLA`):** **`3.5s`** (`32.5 MB` RAM, **3/3 tickers, 71 clean chunks, 0 TOC leaks**) vs `autofacts` `3.8s` (`131.7 MB`, NVDA only).
- **YoY 10-K `Item 1A` Risk Factor Diff (`NVDA, AAPL, TSLA` — 6 full 10-Ks):** **`2.4s`** (`29.5 MB` RAM, **`$0` LLM cost**, deterministic added/modified/removed paragraphs).
- **All-US Public Revenue Screener (`CY2025` Top 20):** **`2.6s`** (`2.3 MB` RAM, merges multiple GAAP revenue frames so `#1 AMZN $716.92B`, `#2 WMT $713.16B`, `#4 AAPL $416.16B`, `#6 GOOGL $402.84B` all appear with tickers) vs `autofacts` `4.1s` (`46.2 MB`, missed Amazon & Apple, `ticker: null`).
- **5-Ticker Form 4 Insiders (20 rows) & XBRL Financials:** **`3.7s`** (`4/4` active tickers, VWAP + footnote price recovery) vs `8.0s` / `18.2s`; **`1.7s`** (`8.6 MB`, 4-year 10-K + standalone quarterly FCF + YoY) vs `3.2s` (`47.6 MB`, single income statement) and `2.6s` (`42.3 MB`, NVDA only).
- **Form D Operating Startups (30 rows):** **`100%` pure startups (`30/30`)** at `9.3 MB` RAM with `0` SPVs, `0` REITs, and `0` duplicate CIKs (`pink_comic` has no SPV/fund filter; `autofacts` took `56.5s` with `81%` funds/SPVs).
- **Mega-Fund 13F-HR Streaming (`BlackRock 23.4 MB / $6.79T`):** **`2.5s`** (`61 MB` RAM, `5,805` consolidated positions) + **13-tool Standby MCP (`0.09–1.4s` live responses)** with `$0` start fee.

---

## All 11 Extraction Modes

| Mode | SEC Forms / API | Highlights |
| :--- | :--- | :--- |
| **`filings`** | `10-K`, `10-Q`, `S-1`, `DEF 14A`, `20-F`, `6-K`, all forms | Round-robin 1–50 tickers + full-text EFTS search (`"material weakness"`, `"going concern"`), clean `matchedDocument` exhibit split. |
| **`sections`** | `10-K`, `10-Q`, `S-1`, `DEF 14A`, `20-F` | TOC-filtered `Item 1`, `Item 1A`, `Item 1C`, `Item 7`, `Item 7A`, `10-Q Item 2/1A` + UTF-8 rune-safe overlapping RAG chunks (`chunkSize`). |
| **`risk_diff`** | Latest vs Prior `10-K` / `20-F` | Deterministic YoY `Item 1A` Risk Factor Diff (`addedRisks`, `removedRisks`, `modifiedRisks`, `overallChangeScorePct`, `wordCountDelta`, `$0` LLM). |
| **`screener`** | SEC XBRL Frames API | Cross-company ranking across `~4,500+` US public companies (`revenue`, `net_income`, `rd`, `ocf`, `capex`, `assets`, `cash`, `debt`, `equity`, `eps`) with auto instant periods & 1,000× scale-typo outlier guard. |
| **`financials`** | SEC XBRL `companyfacts` | 3-statement annual history (up to 10y) + standalone quarterly OCF/CapEx/FCF, YoY growth, margins, shares outstanding. |
| **`funding`** | `D`, `D/A` | Dual SPV/fund/REIT filter, `sortBy` (`latest`, `amount_sold_desc`, `offering_desc`), `dedupeByCik`, `entityTypes`, direct `cik`/`accessionNumber` lookup, `ceoName`, `signerName`, `useOfProceedsClarification`. |
| **`insiders`** | `4`, `4/A` | Round-robin 1–50 tickers or market-wide, VWAP partial-fill consolidation, joint-filer mirror dedup, footnote price recovery, `exclude10b51`, `cSuiteOnly`, `majorExchangesOnly`. |
| **`clusters`** | `4`, `4/A` | Multi-insider open-market cluster buys (`minBuyers >= 2`), cross-filing D/I & I/I anti-gaming dedup, concurrent-sale `netBuyOnly` guard. |
| **`events`** | `8-K`, `8-K/A` | All 33 official item codes including rare `1.05` Cybersecurity & `2.05` Layoffs, concurrent `EX-99.1` press release extraction. |
| **`activist`** | `SCHEDULE 13D`, `13G` | 5%+ activist stakes with Item 4 Purpose of Transaction + passive institutional 13G stakes enriched with ticker & exchange. |
| **`holdings`** | `13F-HR`, `13F-HR/A` | 48 MB streaming XML parser (BlackRock, JPMorgan, Berkshire Hathaway), multi-manager CUSIP consolidation, portfolio weight `%`, `holdingQuery`. |

---

## Input & Output Examples

### Input Example (10-K Sections & RAG Chunks)

```json
{
  "mode": "sections",
  "tickers": ["NVDA", "AAPL", "MSFT"],
  "forms": ["10-K"],
  "targetSections": ["item_1", "item_1a", "item_7"],
  "maxSectionChars": 8000,
  "chunkSize": 1500,
  "chunkOverlap": 200
}
```

### Input Example (SPV-Filtered US Startup Form D Sorted by Largest Round)

```json
{
  "mode": "funding",
  "days": 7,
  "excludeFunds": true,
  "excludeSpvs": true,
  "sortBy": "amount_sold_desc",
  "minAmountSoldUsd": 1000000,
  "maxResults": 10
}
```

### Sample Form D JSON Output

```json
{
  "recordType": "form_d",
  "accessionNumber": "0002171993-26-000001",
  "formType": "D",
  "filedAt": "2026-12-23",
  "cik": "0002171993",
  "cleanCompanyName": "Go Vitalize",
  "entityClassification": "operating_startup",
  "industryGroup": "Other Health Care",
  "city": "Austin",
  "stateOrCountry": "TX",
  "totalOfferingAmountUsd": 1500000,
  "totalAmountSoldUsd": 300000,
  "ceoName": "Michael Andrew Evans",
  "ceoTitle": "President, director and co-founder",
  "signerName": "Melania Byrd",
  "leadHeadline": "Go Vitalize raised $300K (TX · Other Health Care · CEO: Michael Andrew Evans)",
  "secFilingUrl": "https://www.sec.gov/Archives/edgar/data/2171993/000217199326000001/0002171993-26-000001-index.htm"
}
```

---

## API, Python & 13-Tool MCP Integration

### Python Example (`apify-client`)

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("spiky_closet/sec-funding-insider-mcp").call(run_input={
    "mode": "risk_diff",
    "tickers": ["NVDA", "AAPL", "MSFT"],
    "maxDiffItems": 5
})
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item["diffSummary"])
```

### Streamable HTTP MCP Server (13 Tools — Claude Desktop, Cursor, n8n AI Agents)

Endpoint: `https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp` (`Authorization: Bearer <APIFY_TOKEN>`)

- `search_sec_filings` · `extract_filing_sections` · `diff_risk_factors` · `screen_xbrl_companies`
- `get_company_financials` · `search_startup_funding` · `search_insider_trades` · `find_insider_cluster_buys`
- `search_corporate_events` · `search_activist_stakes` · `search_13f_holdings` · `get_company_sec_dossier` · `get_filing_document`

---

## Pricing

- **Start fee:** `$0` (Pay-Per-Event billing).
- **Free tier (`$5/mo` Apify credit):** `$0.20 / 1,000` records (`filing-result`) = up to **25,000 free SEC intelligence records per month** with no credit card required.
- **Volume tier discounts:** Automatic discounts down to Gold/Platinum/Diamond (**`$0.14 / 1,000`**).
- **Zero charge on filtered/empty/duplicate runs:** Filtered SPVs/funds, non-matching queries, and previously seen filings in `onlyNewFilings: true` incur `$0`.

---

## Frequently Asked Questions

**Does this Actor require an SEC API key, LLM key, or proxies?**  
No. It calls official SEC EDGAR public APIs directly in pure Go, and Year-over-Year Risk Factor Diff runs deterministically at `$0` LLM cost.

**Can I run daily automated Slack, Clay, or n8n monitors without duplicate alerts?**  
Yes. Set `onlyNewFilings: true` and an optional `monitorName`. Seen accession numbers are persisted in Apify Key-Value Store and skipped at `$0`.

**Is this affiliated with the U.S. SEC?**  
No. This is an independent developer tool reading public SEC EDGAR disclosures.

---

## Related Actors

- **[Google Ads Transparency Scraper & MCP](https://apify.com/spiky_closet/google-ads-transparency-scraper)** — Active Google Search, YouTube & Display ads, EU/EEA DSA reach, and bulk domain screening.
- **[Website Tech Stack, GTM Ad Pixels & DNS SaaS Detector](https://apify.com/spiky_closet/tech-stack-ad-pixel-detector)** — 292 unique HTTP & DNS technologies, static `gtm.js` pixel IDs, and 67 unique DNS TXT SaaS verifications.
- **[Unified 17-ATS Jobs, Salary & Hiring Intelligence](https://apify.com/spiky_closet/ats-jobs-hiring-intel)** — 17 proxy-free ATS platforms plus 699K+ global jobs across 13,763 portals (`Ashby`, `Greenhouse`, `Lever`, `Workday`, `SmartRecruiters`, `BambooHR`, `Recruitee`, `Workable`, `Personio`, `Rippling`, `Gem`, `Pinpoint`, `Teamtailor`, `Oracle Cloud HCM`, `Eightfold`, `BreezyHR`, `Phenom`) with salary normalization and JD tech signals.
- **[SiteBrief — Website Contacts, People, Pricing & `/llms.txt`](https://apify.com/spiky_closet/website-contacts-pricing-intel)** — MX-verified emails, E.164 phones, 20 socials, live `/pricing`, and `/llms.txt` briefs (`$0` on 0 contacts).

---

## Run Locally via `npm` / `npx` (`stdio`)

```bash
export APIFY_TOKEN="your_apify_token"   # optional — works keyless in limited trial mode
npx -y filingsignal-sec-edgar-mcp
```

Official MCP Registry: `io.github.yun87457-web/sec-edgar-funding-insider-mcp`

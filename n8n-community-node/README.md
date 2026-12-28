# n8n-nodes-filingsignal-sec-edgar

n8n community node for querying official SEC EDGAR filings as structured JSON inside workflows and AI Agent nodes via RapidAPI.

## Installation

Install `n8n-nodes-filingsignal-sec-edgar` in n8n under **Settings → Community Nodes → Install**.

For self-hosted npm installations:

```bash
npm install n8n-nodes-filingsignal-sec-edgar
```

## Credentials

1. Subscribe to [SEC EDGAR (FilingSignal) on RapidAPI](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api) (the free plan includes 150 calls per month).
2. Copy your RapidAPI key.
3. In n8n, create a new **SEC EDGAR (FilingSignal) API** credential (`filingSignalApi`), paste your **RapidAPI Key**, and click **Save**.
4. Saving verifies the connection with a live `GET /holdings?cik=0001067983&topHoldings=1` check (Berkshire Hathaway 13F-HR).

The credential automatically attaches `x-rapidapi-key` and `x-rapidapi-host: sec-edgar-form-d-funding-form-4-insider-8-k-api.p.rapidapi.com` headers.

## Operations (12 Total)

Operations are grouped under 4 resources. Comma-separated text inputs are trimmed and split into arrays automatically before sending the request.

### Company & Financial

| Operation | Endpoint | Description | Required Parameters | Additional Fields (default) |
| :--- | :--- | :--- | :--- | :--- |
| **Get Company Dossier** (`ticker`) | `GET /ticker/{symbol}` | Single-call dossier combining XBRL financials, recent 8-K events, and Form 4 insider trades for one ticker. | **Ticker Symbol** (`NVDA`) | **Lookback Days** (`60`) |
| **Get Financials (XBRL)** (`financials`) | `POST /financials` | Normalized annual and quarterly 3-statement XBRL financials. | **Tickers** (`AAPL`) | **Max Annual Years** (`4`) |
| **Screen Stocks (XBRL)** (`screener`) | `POST /screener` | Rank US public companies by an XBRL metric and SEC frame period. | **Metric** (`revenue`), **Period** (`CY2025`) | **Max Results** (`25`, 1–100), **Sort Order** (`desc` \| `asc`) |

### Filing & Risk

| Operation | Endpoint | Description | Required Parameters | Additional Fields (default) |
| :--- | :--- | :--- | :--- | :--- |
| **Search** (`filings`) | `POST /filings` | Search 10-K, 10-Q, S-1, DEF 14A, and other EDGAR filings. | — | **Form Types** (`10-K`), **Keyword Query** (`""`), **Tickers** (`""`), **Max Results** (`25`, 1–100) |
| **Search Form 8-K Events** (`events`) | `POST /events` | Fetch Form 8-K material events and linked EX-99.1 exhibit metadata. | — | **8-K Item Codes** (`""`), **Include Exhibits** (`true`), **Lookback Days** (`7`), **Tickers** (`""`), **Max Results** (`25`, 1–100) |
| **Search Sections** (`sections`) | `POST /sections` | Extract TOC-filtered 10-K and 10-Q sections and optional RAG chunks. | **Tickers** (`AAPL`) | **Target Sections** (`1A`), **Chunk Size** (`0`, disabled), **Max Section Chars** (`6000`), **Max Results** (`25`, 1–100) |
| **Get Risk Factor Diff** (`riskDiff`) | `POST /risk-diff` | Deterministic year-over-year 10-K Item 1A risk factor comparison. | **Tickers** (`AAPL`) | **Max Diff Items** (`10`), **Max Results** (`25`, 1–100) |

### Funding

| Operation | Endpoint | Description | Required Parameters | Additional Fields (default) |
| :--- | :--- | :--- | :--- | :--- |
| **Search Form D Funding** (`funding`) | `POST /funding` | Find recent SPV-filtered and fund-filtered Form D startup funding rounds. | — | **Exclude Pooled Funds** (`true`), **Exclude SPVs** (`true`), **Lookback Days** (`7`), **Min Amount Sold (USD)** (`0`, disabled), **Max Results** (`25`, 1–100) |

### Ownership & Insider

| Operation | Endpoint | Description | Required Parameters | Additional Fields (default) |
| :--- | :--- | :--- | :--- | :--- |
| **Search Form 4 Insider Trades** (`insiders`) | `POST /insiders` | Query VWAP-consolidated Form 4 insider buys and sells with Rule 10b5-1 awareness. | — | **Tickers** (`""`), **Lookback Days** (`7`), **Open Market Only** (`true`), **Exclude 10b5-1 Plans** (`false`), **Max Results** (`25`, 1–100) |
| **Find Insider Cluster Buys** (`clusters`) | `POST /insiders/clusters` | Detect multi-insider open-market cluster buys. | — | **Lookback Days** (`14`), **Min Distinct Buyers** (`2`), **Net Buy Only** (`true`), **Max Results** (`25`, 1–100) |
| **Search 13D/13G Activist Stakes** (`activist`) | `POST /activist` | Find activist and 5%+ beneficial ownership filings. | — | **Lookback Days** (`14`), **Min Percent Owned** (`0`, disabled), **Max Results** (`25`, 1–100) |
| **Search 13F Holdings** (`holdings`) | `POST /holdings` | Query quarterly Form 13F-HR institutional holdings by manager CIK or holding filter. | — | **Manager CIK** (`0001067983`), **Holding Filter** (`""`), **Top Holdings** (`15`) |

## Worked Examples

### Example 1: Get Company Dossier (`AAPL`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Resource** | `Company & Financial` |
| **Operation** | `Get Company Dossier` |
| **Ticker Symbol** | `AAPL` |
| **Additional Fields → Lookback Days** | `60` |

Abbreviated JSON output (trimmed from a live `GET /ticker/AAPL` response):

```json
{
  "company": {
    "cik": "0000320193",
    "cikInt": 320193,
    "ticker": "AAPL",
    "name": "Apple Inc.",
    "exchange": "Nasdaq"
  },
  "latestFinancials": {
    "recordType": "company_financials",
    "ticker": "AAPL",
    "latestAnnual": {
      "form": "10-K",
      "fiscalYear": 2026,
      "periodEnd": "2026-09-26",
      "filedAt": "2026-11-03",
      "revenueUsd": 478834000000,
      "netIncomeUsd": 132175000000,
      "epsDilutedUsd": 8.98,
      "freeCashFlowUsd": 136056000000,
      "grossMarginPct": 48.8,
      "operatingMarginPct": 33,
      "netMarginPct": 27.6,
      "revenueYoYPct": 15.1
    },
    "latestQuarter": {
      "form": "10-Q",
      "fiscalYear": 2026,
      "fiscalPeriod": "Q3",
      "periodEnd": "2026-06-27",
      "revenueUsd": 109417000000,
      "netIncomeUsd": 29789000000,
      "freeCashFlowUsd": 31914000000
    },
    "annualHistory": ["..."]
  },
  "recentEvents": [
    {
      "formType": "8-K",
      "filedAt": "2026-11-09",
      "items": ["8.01", "9.01"],
      "eventSummary": "8.01: Other Events | 9.01: Financial Statements and Exhibits",
      "hasPressRelease": false,
      "secFilingUrl": "https://www.sec.gov/Archives/edgar/data/320193/000114036126042798/0001140361-26-042798-index.htm"
    }
  ],
  "recentInsiderTrades": [
    {
      "formType": "4",
      "filedAt": "2026-12-23",
      "reportingOwnerName": "Newstead Jennifer",
      "officerTitle": "SVP, GC and Government Affairs",
      "transactionCode": "S",
      "shares": 2480,
      "pricePerShareUsd": 345.04,
      "totalValueUsd": 855699.2,
      "is10b51": true,
      "tradeSummary": "Newstead Jennifer (SVP, GC and Government Affairs) Sold $856K of AAPL"
    }
  ]
}
```

### Example 2: Search Form 4 Insider Trades (`AAPL`)

Parameters:

| Parameter | Value |
| :--- | :--- |
| **Resource** | `Ownership & Insider` |
| **Operation** | `Search Form 4 Insider Trades` |
| **Additional Fields → Tickers** | `AAPL` |
| **Additional Fields → Lookback Days** | `7` |
| **Additional Fields → Open Market Only** | `true` |
| **Additional Fields → Exclude 10b5-1 Plans** | `false` |
| **Additional Fields → Max Results** | `2` |

Abbreviated JSON output (trimmed from a live `POST /insiders` response):

```json
{
  "count": 2,
  "items": [
    {
      "recordType": "form_4",
      "accessionNumber": "0001140361-26-046128",
      "formType": "4",
      "filedAt": "2026-11-30",
      "issuerCik": "0000320193",
      "issuerName": "Apple Inc.",
      "ticker": "AAPL",
      "exchange": "Nasdaq",
      "reportingOwnerName": "Khan Sabih",
      "isOfficer": true,
      "officerTitle": "COO",
      "isCSuite": true,
      "transactionDate": "2026-11-25",
      "transactionCode": "S",
      "transactionType": "sell",
      "isOpenMarket": true,
      "is10b51": false,
      "shares": 55000,
      "pricePerShareUsd": 349.38,
      "totalValueUsd": 19215900,
      "percentChangeHoldings": -4.91,
      "tradeSummary": "Khan Sabih (COO) Sold $19.22M of AAPL",
      "secFilingUrl": "https://www.sec.gov/Archives/edgar/data/320193/000114036126046128/0001140361-26-046128-index.htm"
    }
  ]
}
```

List endpoints return an object containing `count` and `items`. In downstream nodes, reference items with expressions such as `{{$json.items[0].tradeSummary}}` or expand them with the **Split Out** node targeting `items`.

## Error Handling

- `401` / `403`: Checks that your RapidAPI key is valid and actively subscribed to SEC EDGAR (FilingSignal).
- `429`: Indicates RapidAPI rate limit or monthly quota exhaustion.
- Enable **Continue On Fail** in node settings to emit `{ "error": "..." }` instead of stopping the workflow.

## AI Agent Support

`usableAsTool: true` is enabled so n8n AI Agent nodes can invoke any of the 12 SEC EDGAR operations directly as a tool without manual HTTP Request configuration.

## Compatibility

- n8n Nodes API Version: `1` (`strict: true`)
- Node Name: `filingSignal` (`SEC EDGAR (FilingSignal)`)
- Credential Name: `filingSignalApi` (`SEC EDGAR (FilingSignal) API`)
- Source Repository: [yun87457-web/sec-edgar-funding-insider-mcp](https://github.com/yun87457-web/sec-edgar-funding-insider-mcp)

## License

MIT

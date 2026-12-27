# n8n-nodes-filingsignal-sec-edgar

n8n community node for querying official SEC EDGAR filings as clean JSON inside workflows and AI Agent nodes.

## What You Can Pull

Twelve operations cover the full filing pipeline. Run single call company dossiers, SPV filtered Form D startup funding rounds, Rule 10b5 1 aware Form 4 insider trades, multi insider cluster buys, Form 8 K material events with EX 99.1 releases, XBRL three statement financials, Schedule 13D and 13G activist stakes, Form 13F HR institutional holdings by manager CIK, universal filing search, TOC filtered 10 K and 10 Q sections, deterministic year over year Item 1A risk factor diffs, and US stock XBRL screening.

## Setup

Install `n8n-nodes-filingsignal-sec-edgar` from Settings and then Community Nodes in n8n. Grab a free RapidAPI key (150 calls per month included) on [SEC EDGAR FilingSignal on RapidAPI](https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api). Create a new credential in n8n, paste your RapidAPI key, and click Save to verify the live connection against Berkshire Hathaway 13F holdings.

## AI Agent Support

`usableAsTool` is enabled so n8n AI Agent nodes can call any of the 12 SEC EDGAR operations directly without extra HTTP Request wiring.

## License

MIT

# n8n-nodes-filingsignal-sec-edgar

n8n community node for FilingSignal SEC EDGAR intelligence:

- Search SEC Form D startup funding rounds (SPV and pooled-fund filtered, with Clay-ready CEO and LinkedIn fields)
- Search VWAP-consolidated SEC Form 4 insider buys and sells
- Detect multi-insider Form 4 cluster buys
- Search SEC Form 8-K corporate material events with EX-99.1 press release text

## Install in n8n

In n8n, open Settings -> Community Nodes -> Install and enter:

```
n8n-nodes-filingsignal-sec-edgar
```

## Credentials

Create a FilingSignal Apify Token credential using your Apify API token. Free Apify accounts include $5/month in credit (over 3,300 filings per month).

Source and MCP server: https://github.com/yun87457-web/sec-edgar-funding-insider-mcp

#!/usr/bin/env node
/**
 * FilingSignal — Official SEC EDGAR 13-Tool All-in-One SEC EDGAR MCP Server (Form D, 4, 8-K, 10-K/10-Q, 13F-HR, 13D/13G, XBRL)
 * Run locally: npx -y filingsignal-sec-edgar-mcp
 */
import { readFileSync } from "node:fs";
import readline from "node:readline";

const SERVER_NAME = "filingsignal-sec-edgar-mcp";
const SERVER_VERSION = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const APIFY_MCP_URL = process.env.MCP_ENDPOINT_OVERRIDE || "https://spiky-closet--sec-funding-insider-mcp.apify.actor/mcp";
const APIFY_URL = "https://apify.com/spiky_closet/sec-funding-insider-mcp";
const TOOLS = [
  {
    "description": "Search recent US startup funding rounds via official SEC Form D filings with dual SPV/fund filtering, executive/address columns, and SAFE/convertible detection. Defaults: days=7, excludeFunds=true, excludeSpvs=true, maxResults=10, usOnly=false. Routing: Use search_startup_funding when finding private startup capital raises from Form D. Use search_insider_trades or find_insider_cluster_buys instead for public-company Form 4 insider transactions. Use search_corporate_events instead for Form 8-K catalysts. Use get_company_sec_dossier instead for a single public ticker overview. Use get_filing_document instead to read clean text of a specific accessionNumber. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.20/1K Free with $0 on empty/filtered results), or omit it for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on upstream HTTP errors or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "days": {
          "default": 7,
          "description": "Lookback window in days (default 7).",
          "type": "integer"
        },
        "excludeFunds": {
          "default": true,
          "description": "Exclude pooled investment funds (default true).",
          "type": "boolean"
        },
        "excludeSpvs": {
          "default": true,
          "description": "Exclude SPV entities (default true).",
          "type": "boolean"
        },
        "industries": {
          "description": "Optional SEC Form D industry group filter.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "maxAmountSoldUsd": {
          "description": "Maximum capital sold in USD.",
          "type": "number"
        },
        "maxResults": {
          "default": 10,
          "description": "Maximum filings to return (default 10).",
          "type": "integer"
        },
        "minAmountSoldUsd": {
          "description": "Minimum capital sold in USD (e.g. 1000000).",
          "type": "number"
        },
        "query": {
          "description": "Optional keyword search.",
          "type": "string"
        },
        "states": {
          "description": "Optional two-letter state or country codes.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "usOnly": {
          "default": false,
          "description": "Restrict results to US-headquartered issuers (default false).",
          "type": "boolean"
        }
      },
      "type": "object"
    },
    "name": "search_startup_funding",
    "annotations": {
      "title": "Search SEC Form D Startup Funding Rounds",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "items"
      ],
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "recordType": {
                "type": "string"
              },
              "accessionNumber": {
                "type": "string"
              },
              "formType": {
                "type": "string"
              },
              "isAmendment": {
                "type": "boolean"
              },
              "filedAt": {
                "type": "string"
              },
              "cik": {
                "type": "string"
              },
              "entityName": {
                "type": "string"
              },
              "cleanCompanyName": {
                "type": "string"
              },
              "entityType": {
                "type": "string"
              },
              "entityClassification": {
                "type": "string"
              },
              "isOperatingStartup": {
                "type": "boolean"
              },
              "industryGroup": {
                "type": "string"
              },
              "revenueRange": {
                "type": "string"
              },
              "yearOfIncorporation": {
                "type": "integer"
              },
              "jurisdictionOfInc": {
                "type": "string"
              },
              "streetAddress": {
                "type": "string"
              },
              "city": {
                "type": "string"
              },
              "stateOrCountry": {
                "type": "string"
              },
              "zipCode": {
                "type": "string"
              },
              "country": {
                "type": "string"
              },
              "isUsHeadquartered": {
                "type": "boolean"
              },
              "totalOfferingAmountUsd": {
                "type": "number"
              },
              "totalAmountSoldUsd": {
                "type": "number"
              },
              "totalRemainingUsd": {
                "type": "number"
              },
              "minimumInvestmentAcceptedUsd": {
                "type": "number"
              },
              "percentFunded": {
                "type": "number"
              },
              "fundingStageBand": {
                "type": "string"
              },
              "fundingSummary": {
                "type": "string"
              },
              "isOpenRound": {
                "type": "boolean"
              },
              "dateOfFirstSale": {
                "type": "string"
              },
              "exemptions": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "securityTypes": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "isSafeOrConvertible": {
                "type": "boolean"
              },
              "totalNumberAlreadyInvested": {
                "type": "integer"
              },
              "ceoName": {
                "type": "string"
              },
              "ceoTitle": {
                "type": "string"
              },
              "signerName": {
                "type": "string"
              },
              "signerTitle": {
                "type": "string"
              },
              "relatedPersonNames": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "executivesSummary": {
                "type": "string"
              },
              "secFilingUrl": {
                "type": "string"
              }
            }
          }
        }
      }
    }
  },
  {
    "description": "Search SEC Form 4 insider buys & sells with automatic VWAP partial-fill consolidation, % holdings delta, 10b5-1 exclusion, C-suite filter, and OTC major-exchange filter. Defaults: days=7, transactionType='buy', openMarketOnly=true, exclude10b51=true, majorExchangesOnly=true, cSuiteOnly=false, maxResults=10. Routing: Use search_insider_trades when inspecting individual Form 4 transactions. Use find_insider_cluster_buys instead when detecting 2+ distinct insiders buying the same stock. Use get_company_sec_dossier instead for a single ticker's combined financials, 8-K, and Form 4 snapshot. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.20/1K Free with $0 on empty/filtered results), or omit it for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on upstream HTTP errors or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "cSuiteOnly": {
          "default": false,
          "description": "Restrict to C-suite officers (default false).",
          "type": "boolean"
        },
        "days": {
          "default": 7,
          "description": "Lookback window in days (default 7).",
          "type": "integer"
        },
        "exclude10b51": {
          "default": true,
          "description": "Exclude pre-scheduled Rule 10b5-1 plan trades (default true).",
          "type": "boolean"
        },
        "majorExchangesOnly": {
          "default": true,
          "description": "Restrict to major US exchanges and exclude OTC (default true).",
          "type": "boolean"
        },
        "maxResults": {
          "default": 10,
          "description": "Maximum trade records to return (default 10).",
          "type": "integer"
        },
        "minTradeValueUsd": {
          "description": "Optional minimum consolidated trade value in USD.",
          "type": "number"
        },
        "openMarketOnly": {
          "default": true,
          "description": "Include only open-market P/S transactions (default true).",
          "type": "boolean"
        },
        "tickers": {
          "description": "Optional stock ticker filter (e.g. ['NVDA', 'AAPL']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "transactionType": {
          "default": "buy",
          "description": "Transaction direction filter: buy, sell, or all (default 'buy').",
          "enum": [
            "all",
            "buy",
            "sell"
          ],
          "type": "string"
        }
      },
      "type": "object"
    },
    "name": "search_insider_trades",
    "annotations": {
      "title": "Search SEC Form 4 Insider Trades",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "items"
      ],
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "recordType": {
                "type": "string"
              },
              "accessionNumber": {
                "type": "string"
              },
              "formType": {
                "type": "string"
              },
              "isAmendment": {
                "type": "boolean"
              },
              "filedAt": {
                "type": "string"
              },
              "issuerCik": {
                "type": "string"
              },
              "issuerName": {
                "type": "string"
              },
              "ticker": {
                "type": "string"
              },
              "exchange": {
                "type": "string"
              },
              "reportingOwnerCik": {
                "type": "string"
              },
              "reportingOwnerName": {
                "type": "string"
              },
              "isDirector": {
                "type": "boolean"
              },
              "isOfficer": {
                "type": "boolean"
              },
              "isTenPercentOwner": {
                "type": "boolean"
              },
              "officerTitle": {
                "type": "string"
              },
              "isCSuite": {
                "type": "boolean"
              },
              "transactionDate": {
                "type": "string"
              },
              "filingLagDays": {
                "type": "integer"
              },
              "transactionCode": {
                "type": "string"
              },
              "transactionType": {
                "type": "string"
              },
              "isOpenMarket": {
                "type": "boolean"
              },
              "is10b51": {
                "type": "boolean"
              },
              "securityTitle": {
                "type": "string"
              },
              "shares": {
                "type": "number"
              },
              "pricePerShareUsd": {
                "type": "number"
              },
              "priceSource": {
                "type": "string"
              },
              "minPriceUsd": {
                "type": "number"
              },
              "maxPriceUsd": {
                "type": "number"
              },
              "totalValueUsd": {
                "type": "number"
              },
              "fillCount": {
                "type": "integer"
              },
              "directOrIndirect": {
                "type": "string"
              },
              "endingSharesOwned": {
                "type": "number"
              },
              "priorSharesOwned": {
                "type": "number"
              },
              "percentChangeHoldings": {
                "type": "number"
              },
              "isNewPosition": {
                "type": "boolean"
              },
              "isFullExit": {
                "type": "boolean"
              },
              "footnotes": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "tradeSummary": {
                "type": "string"
              },
              "secFilingUrl": {
                "type": "string"
              }
            }
          }
        }
      }
    }
  },
  {
    "description": "Detect multi-insider open-market cluster buys (2+ distinct executives/directors buying the same stock) with joint-filer dedup and concurrent-sale guards. Defaults: days=14, minBuyers=2, minValuePerBuyerUsd=25000, netBuyOnly=true, majorExchangesOnly=true, maxResults=10. Routing: Use find_insider_cluster_buys when screening for coordinated multi-insider buying signals. Use search_insider_trades instead when querying individual Form 4 buys/sells or filtering by tickers. Use get_company_sec_dossier instead for one company's full SEC snapshot. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.20/1K Free with $0 on empty/filtered results), or omit it for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on upstream HTTP errors or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "days": {
          "default": 14,
          "description": "Lookback window in days (default 14).",
          "type": "integer"
        },
        "majorExchangesOnly": {
          "default": true,
          "description": "Restrict to major US exchanges and exclude OTC (default true).",
          "type": "boolean"
        },
        "maxResults": {
          "default": 10,
          "description": "Maximum cluster buy signals to return (default 10).",
          "type": "integer"
        },
        "minBuyers": {
          "default": 2,
          "description": "Minimum distinct insiders buying the same stock (default 2).",
          "type": "integer"
        },
        "minValuePerBuyerUsd": {
          "default": 25000,
          "description": "Minimum USD buy value per distinct insider (default 25000).",
          "type": "number"
        },
        "netBuyOnly": {
          "default": true,
          "description": "Exclude clusters where concurrent sales outweigh buys (default true).",
          "type": "boolean"
        }
      },
      "type": "object"
    },
    "name": "find_insider_cluster_buys",
    "annotations": {
      "title": "Find Multi-Insider SEC Form 4 Cluster Buys",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "items"
      ],
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "recordType": {
                "type": "string"
              },
              "issuerCik": {
                "type": "string"
              },
              "issuerName": {
                "type": "string"
              },
              "ticker": {
                "type": "string"
              },
              "exchange": {
                "type": "string"
              },
              "distinctInsiderBuyers": {
                "type": "integer"
              },
              "cSuiteBuyerCount": {
                "type": "integer"
              },
              "totalBuyValueUsd": {
                "type": "number"
              },
              "totalSharesBought": {
                "type": "number"
              },
              "vwapClusterPriceUsd": {
                "type": "number"
              },
              "avgPercentChangeHoldings": {
                "type": "number"
              },
              "hasConcurrentSales": {
                "type": "boolean"
              },
              "totalConcurrentSellUsd": {
                "type": "number"
              },
              "netBuyMinusSellUsd": {
                "type": "number"
              },
              "buyerNames": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "buyerSummary": {
                "type": "string"
              },
              "firstBuyDate": {
                "type": "string"
              },
              "lastBuyDate": {
                "type": "string"
              },
              "filingUrls": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              }
            }
          }
        }
      }
    }
  },
  {
    "description": "Search SEC Form 8-K corporate material events (all 33 official item codes) with automatic EX-99.1 press release exhibit discovery and clean text extraction. Defaults: days=7, maxResults=8. Routing: Use search_corporate_events when searching Form 8-K filings across tickers, item codes, or categories. Use get_filing_document instead to fetch clean text of a specific exhibit or accessionNumber. Use get_company_sec_dossier instead for a single ticker's financials, 8-Ks, and Form 4 trades together. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing at $0.20/1K Free with $0 on empty/filtered results), or omit it for the rate-limited zero-key free trial. Errors: Returns isError=true with a message on upstream HTTP errors or timeouts (45s).",
    "inputSchema": {
      "properties": {
        "days": {
          "default": 7,
          "description": "Lookback window in days (default 7).",
          "type": "integer"
        },
        "eventCategories": {
          "description": "Optional category filters: earnings, m_and_a, exec_change, layoffs, cybersecurity, distress_compliance.",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "items": {
          "description": "Optional SEC 8-K item codes, e.g. ['2.02','5.02','1.05'].",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "maxResults": {
          "default": 8,
          "description": "Maximum 8-K filings to return (default 8).",
          "type": "integer"
        },
        "query": {
          "description": "Optional full-text keyword filter.",
          "type": "string"
        },
        "tickers": {
          "description": "Optional stock ticker filter (e.g. ['NVDA', 'MSFT']).",
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "name": "search_corporate_events",
    "annotations": {
      "title": "Search SEC Form 8-K Corporate Events",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "count",
        "items"
      ],
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "recordType": {
                "type": "string"
              },
              "accessionNumber": {
                "type": "string"
              },
              "formType": {
                "type": "string"
              },
              "isAmendment": {
                "type": "boolean"
              },
              "filedAt": {
                "type": "string"
              },
              "cik": {
                "type": "string"
              },
              "companyName": {
                "type": "string"
              },
              "ticker": {
                "type": "string"
              },
              "exchange": {
                "type": "string"
              },
              "items": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "itemDescriptions": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "eventSummary": {
                "type": "string"
              },
              "hasPressRelease": {
                "type": "boolean"
              },
              "primaryExcerpt": {
                "type": "string"
              },
              "exhibits": {
                "type": "array",
                "items": {
                  "type": "object"
                }
              },
              "secFilingUrl": {
                "type": "string"
              }
            }
          }
        }
      }
    }
  },
  {
    "description": "Single-call public company SEC dossier returning CIK, exchange, latest normalized XBRL financials, recent 8-K material catalysts (with EX-99.1 excerpts), and consolidated open-market Form 4 trades. Defaults: days=60. Routing: Use get_company_sec_dossier when researching one public company by ticker or CIK. Use search_corporate_events or search_insider_trades instead for multi-company screens. Use get_filing_document instead to read a specific accessionNumber filing or exhibit. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing), or omit it for the rate-limited zero-key free trial. Errors: Returns isError=true with a message if symbol cannot be resolved or on upstream HTTP/timeout errors (45s).",
    "inputSchema": {
      "properties": {
        "days": {
          "default": 60,
          "type": "integer"
        },
        "symbol": {
          "description": "Stock ticker (e.g. NVDA, AAPL) or 10-digit CIK",
          "type": "string"
        }
      },
      "required": [
        "symbol"
      ],
      "type": "object"
    },
    "name": "get_company_sec_dossier",
    "annotations": {
      "title": "Get Public Company SEC Dossier",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "company",
        "latestFinancials",
        "recentEvents",
        "recentInsiderTrades"
      ],
      "properties": {
        "company": {
          "type": "object",
          "properties": {
            "cik": {
              "type": "string"
            },
            "cikInt": {
              "type": "integer"
            },
            "ticker": {
              "type": "string"
            },
            "name": {
              "type": "string"
            },
            "exchange": {
              "type": "string"
            }
          }
        },
        "latestFinancials": {
          "type": "object",
          "properties": {
            "recordType": {
              "type": "string"
            },
            "cik": {
              "type": "string"
            },
            "companyName": {
              "type": "string"
            },
            "ticker": {
              "type": "string"
            },
            "exchange": {
              "type": "string"
            },
            "latestAnnual": {
              "type": "object"
            },
            "latestQuarter": {
              "type": "object"
            },
            "annualHistory": {
              "type": "array",
              "items": {
                "type": "object"
              }
            },
            "financialSummary": {
              "type": "string"
            },
            "secCompanyFactsUrl": {
              "type": "string"
            }
          }
        },
        "recentEvents": {
          "type": "array",
          "items": {
            "type": "object"
          }
        },
        "recentInsiderTrades": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "description": "Fetch and clean the readable text of a specific SEC filing or EX-99.1/EX-10.1 exhibit by accessionNumber with token-budget clamping. Defaults: maxExcerptChars=2000; auto-discovers EX-99.1 (or first exhibit) when filename is omitted. Routing: Use get_filing_document when you already have an accessionNumber and want clean exhibit text. Use search_corporate_events or get_company_sec_dossier instead to discover recent filings and accession numbers first. Auth & cost: Authenticate via APIFY_TOKEN ($0 start fee, $5/mo free credit, Pay-Per-Event billing), or omit it for the rate-limited zero-key free trial. Errors: Returns isError=true if accessionNumber does not match 0000000000-00-000000, if filename cannot be auto-discovered, or on upstream HTTP/timeout errors (45s).",
    "inputSchema": {
      "properties": {
        "accessionNumber": {
          "description": "SEC accession number (0000000000-00-000000).",
          "type": "string"
        },
        "cik": {
          "description": "Optional issuer 10-digit CIK (auto-recovered from discovered exhibit URL when omitted).",
          "type": "string"
        },
        "filename": {
          "description": "Optional exhibit filename; auto-discovers EX-99.1 if omitted.",
          "type": "string"
        },
        "maxExcerptChars": {
          "default": 2000,
          "description": "Maximum characters of cleaned filing text to return (default 2000).",
          "type": "integer"
        }
      },
      "required": [
        "accessionNumber"
      ],
      "type": "object"
    },
    "name": "get_filing_document",
    "annotations": {
      "title": "Get Clean SEC Filing or Exhibit Text",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    },
    "outputSchema": {
      "type": "object",
      "required": [
        "accessionNumber",
        "cik",
        "filename",
        "url",
        "charCount",
        "text"
      ],
      "properties": {
        "accessionNumber": {
          "type": "string"
        },
        "cik": {
          "type": "string"
        },
        "filename": {
          "type": "string"
        },
        "url": {
          "type": "string"
        },
        "charCount": {
          "type": "integer"
        },
        "text": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "get_company_financials",
    "description": "Extract normalized SEC XBRL 3-statement financials (Revenue, Gross/Operating/Net Income, Margins, YoY growth, EPS, Cash, Debt, Assets, Equity, Operating Cash Flow, Free Cash Flow) across latest 10-K, 10-Q, and multi-year annual history. Defaults: maxAnnualYears=4, maxResults=10. Routing: Use get_company_financials for multi-year normalized 3-statement financials of named tickers. Use screen_xbrl_companies instead to rank ~4,500+ US public companies on a single metric. Use get_company_sec_dossier for financials combined with recent 8-K catalysts and Form 4 insider trades. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on invalid tickers, upstream HTTP errors, or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "maxAnnualYears": {
          "default": 4,
          "type": "integer"
        },
        "maxResults": {
          "default": 10,
          "type": "integer"
        },
        "tickers": {
          "description": "Stock tickers or CIKs (e.g. ['NVDA', 'AAPL', 'MSFT'])",
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "required": [
        "tickers"
      ],
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Get SEC XBRL Company Financials"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "name": "search_activist_stakes",
    "description": "Search SEC Schedule 13D (activist 5%+ stakes with Item 4 Purpose of Transaction) and Schedule 13G (passive institutional 5%+ stakes) enriched with issuer ticker & exchange. Defaults: days=14, activistOnly=false, excludeAmendments=false, majorExchangesOnly=false, maxResults=10 (no cursor pagination). Routing: Use search_activist_stakes for 5%+ beneficial ownership filings (13D/13G). Use search_13f_holdings instead for quarterly institutional manager equity portfolios (13F-HR). Use search_insider_trades for officer/director Form 4 transactions. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on upstream HTTP errors or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "activistOnly": {
          "default": false,
          "type": "boolean"
        },
        "days": {
          "default": 14,
          "type": "integer"
        },
        "excludeAmendments": {
          "default": false,
          "type": "boolean"
        },
        "majorExchangesOnly": {
          "default": false,
          "type": "boolean"
        },
        "maxResults": {
          "default": 10,
          "type": "integer"
        },
        "minPercentOwned": {
          "description": "Minimum beneficial ownership % (e.g. 5 or 10)",
          "type": "number"
        },
        "tickers": {
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Search SEC Schedule 13D/13G 5%+ Stakes"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "name": "search_13f_holdings",
    "description": "Extract quarterly SEC Form 13F-HR institutional equity portfolios (e.g. Berkshire Hathaway 0001067983, BlackRock, hedge funds) with multi-manager CUSIP consolidation, portfolio weight %, and optional holdingQuery filter. Defaults: days=120, topHoldings=15, maxResults=5 (no cursor pagination). Routing: Use search_13f_holdings for quarterly institutional portfolio holdings (13F-HR). Use search_activist_stakes instead for 5%+ Schedule 13D/13G stakes. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on invalid CIK/ticker, upstream HTTP errors, or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "days": {
          "default": 120,
          "type": "integer"
        },
        "holdingQuery": {
          "description": "Optional issuer name or CUSIP filter inside each 13F portfolio (e.g. 'APPLE', 'NVIDIA')",
          "type": "string"
        },
        "maxResults": {
          "default": 5,
          "type": "integer"
        },
        "tickers": {
          "description": "Manager CIKs or tickers (e.g. ['0001067983', 'NVDA'])",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "topHoldings": {
          "default": 15,
          "type": "integer"
        }
      },
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Search SEC Form 13F-HR Institutional Holdings"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "name": "search_sec_filings",
    "description": "Search ANY SEC EDGAR form type (10-K, 10-Q, S-1 IPO, DEF 14A proxy, 8-K, 20-F, 6-K, 424B4) across 1-50 tickers or full-text EFTS keyword search across all US public filers. Defaults: includeExcerpt=false, majorExchangesOnly=false, maxResults=10 (no cursor pagination). Routing: Use search_sec_filings to discover filing metadata and URLs (10-K/10-Q/S-1/DEF 14A/etc.). Use extract_filing_sections instead to pull clean Item 1/1A/7 prose or RAG chunks, diff_risk_factors for YoY Item 1A changes, or get_filing_document for a single accessionNumber/EX-99.1 exhibit. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on upstream HTTP errors or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "days": {
          "type": "integer"
        },
        "forms": {
          "description": "e.g. ['10-K', '10-Q', 'S-1', 'DEF 14A']",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "includeExcerpt": {
          "default": false,
          "type": "boolean"
        },
        "majorExchangesOnly": {
          "default": false,
          "type": "boolean"
        },
        "maxResults": {
          "default": 10,
          "type": "integer"
        },
        "query": {
          "description": "Optional full-text EFTS keyword search (e.g. '\"material weakness\"', 'tariffs')",
          "type": "string"
        },
        "tickers": {
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Search All SEC EDGAR Filings (10-K/10-Q/S-1/DEF 14A)"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "name": "extract_filing_sections",
    "description": "Extract clean, TOC-filtered narrative sections (Item 1 Business, Item 1A Risk Factors, Item 1C Cybersecurity, Item 7 MD&A) and optional overlapping RAG chunks from 10-K, 10-Q, S-1, DEF 14A, or 20-F filings. Defaults: forms=['10-K'], maxResults=2, maxSectionChars=6000, chunkOverlap=200. Routing: Use extract_filing_sections when you need structured narrative sections or RAG chunks. Use diff_risk_factors instead for deterministic YoY Item 1A Risk Factor comparison. Use get_filing_document for raw exhibit text (e.g. EX-99.1). Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on invalid accessionNumber/tickers, upstream HTTP errors, or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "accessionNumber": {
          "description": "Optional exact accession number instead of tickers",
          "type": "string"
        },
        "chunkOverlap": {
          "default": 200,
          "type": "integer"
        },
        "chunkSize": {
          "description": "Set >0 (e.g. 1500) to emit overlapping RAG chunks",
          "type": "integer"
        },
        "forms": {
          "description": "Default ['10-K'] (also supports '10-Q', 'S-1', 'DEF 14A', '20-F')",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "maxResults": {
          "default": 2,
          "type": "integer"
        },
        "maxSectionChars": {
          "default": 6000,
          "type": "integer"
        },
        "targetSections": {
          "description": "e.g. ['item_1', 'item_1a', 'item_7'] or ['business', 'risk_factors', 'mda']",
          "items": {
            "type": "string"
          },
          "type": "array"
        },
        "tickers": {
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Extract 10-K/10-Q Sections & RAG Chunks"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "name": "diff_risk_factors",
    "description": "Deterministic Year-over-Year 10-K Item 1A Risk Factors diff comparing each company's latest 10-K against its prior-year 10-K (added, removed, and materially modified risks at $0 LLM cost). Defaults: maxDiffItems=5, maxResults=3. Routing: Use diff_risk_factors to detect new or edited Item 1A risk language YoY. Use extract_filing_sections instead when you want full section text or RAG chunks. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on missing prior 10-K/tickers, upstream HTTP errors, or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "maxDiffItems": {
          "default": 5,
          "type": "integer"
        },
        "maxResults": {
          "default": 3,
          "type": "integer"
        },
        "tickers": {
          "description": "Stock tickers or CIKs (e.g. ['NVDA', 'AAPL', 'TSLA'])",
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "required": [
        "tickers"
      ],
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Diff Year-over-Year 10-K Item 1A Risk Factors"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  },
  {
    "name": "screen_xbrl_companies",
    "description": "Cross-company US public stock financial screener powered by SEC XBRL Frames API (merges GAAP alias frames so 'revenue' covers ~4,500+ companies including AMZN, WMT, AAPL, GOOGL, NVDA in one <1s call). Defaults: metric='revenue', period='CY2025', sortOrder='desc', majorExchangesOnly=true, maxResults=20 (no cursor pagination). Routing: Use screen_xbrl_companies to rank/filter the whole US public market by one metric. Use get_company_financials instead for detailed multi-year 3-statement history of specific tickers. Auth & cost: APIFY_TOKEN ($0 start fee, $5/mo free credit, $0.20/1K Free) or zero-key rate-limited trial. Errors: Returns isError=true on invalid metric/period, upstream HTTP errors, or 45s timeouts.",
    "inputSchema": {
      "properties": {
        "majorExchangesOnly": {
          "default": true,
          "type": "boolean"
        },
        "maxResults": {
          "default": 20,
          "type": "integer"
        },
        "maxValue": {
          "type": "number"
        },
        "metric": {
          "default": "revenue",
          "description": "revenue, net_income, operating_income, gross_profit, rd, ocf, capex, assets, liabilities, cash, debt, equity, eps, or raw US-GAAP tag",
          "type": "string"
        },
        "minValue": {
          "type": "number"
        },
        "period": {
          "default": "CY2025",
          "description": "Calendar period e.g. CY2025, CY2025Q3, 2025",
          "type": "string"
        },
        "sortOrder": {
          "default": "desc",
          "enum": [
            "desc",
            "asc"
          ],
          "type": "string"
        },
        "tickers": {
          "description": "Optional subset of tickers or CIKs to compare",
          "items": {
            "type": "string"
          },
          "type": "array"
        }
      },
      "type": "object"
    },
    "annotations": {
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true,
      "readOnlyHint": true,
      "title": "Screen All US Public Companies via SEC XBRL Frames"
    },
    "outputSchema": {
      "type": "object",
      "properties": {
        "count": {
          "type": "integer"
        },
        "items": {
          "type": "array",
          "items": {
            "type": "object"
          }
        }
      }
    }
  }
];

const TRIAL_URL = "https://filingsignal-trial.mcp-edge-trial.workers.dev";
const FETCH_TIMEOUT_MS = 45000;

function ensureStructuredContent(obj) {
  const res = obj?.result;
  if (!res || res.isError || res.structuredContent !== undefined || !Array.isArray(res.content)) {
    return obj;
  }
  const txt = res.content.find((c) => c?.type === "text" && typeof c.text === "string")?.text;
  if (!txt) return obj;
  try {
    const parsed = JSON.parse(txt);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      res.structuredContent = parsed;
    }
  } catch {}
  return obj;
}

const writeMsg = (m) => process.stdout.write(JSON.stringify(ensureStructuredContent(m)) + "\n");

async function proxyMcp(payload, token) {
  const res = await fetch(APIFY_MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS)
  });
  const txt = await res.text();
  if (!res.ok) throw new Error(`MCP HTTP ${res.status}: ${txt.slice(0, 260)}`);
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("text/event-stream")) {
    const lines = txt.split(/\r?\n/).filter((l) => l.startsWith("data:"));
    for (let i = lines.length - 1; i >= 0; i--) {
      const raw = lines[i].slice(5).trim();
      if (raw && raw !== "[DONE]") {
        try { return JSON.parse(raw); } catch {}
      }
    }
    throw new Error("Empty SSE response from MCP endpoint");
  }
  return JSON.parse(txt);
}

async function callZeroKeyTrial(toolName, args) {
  const res = await fetch(TRIAL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tool: toolName, arguments: args || {} }),
    signal: AbortSignal.timeout(30000)
  });
  const txt = await res.text();
  if (!res.ok) throw new Error(`Free trial HTTP ${res.status}: ${txt.slice(0, 260)}`);
  try { return JSON.stringify(JSON.parse(txt), null, 2); } catch { return txt; }
}

async function handle(msg) {
  const { id, method, params } = msg;
  const hasId = id !== undefined && id !== null;
  if (method === "initialize") {
    if (!hasId) return;
    return writeMsg({ jsonrpc: "2.0", id, result: { protocolVersion: params?.protocolVersion || "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: SERVER_NAME, version: SERVER_VERSION } } });
  }
  if (method === "notifications/initialized" || method === "notifications/cancelled") return;
  if (method === "ping") return hasId && writeMsg({ jsonrpc: "2.0", id, result: {} });
  if (method === "tools/list") {
    if (!hasId) return;
    return writeMsg({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
  }
  if (method === "tools/call") {
    if (!hasId) return;
    const toolName = params?.name;
    const args = params?.arguments || {};
    if (!TOOLS.some((t) => t.name === toolName)) {
      return writeMsg({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: `Unknown tool: ${toolName}. Available tools: ${TOOLS.map((t) => t.name).join(", ")}` }] } });
    }
    const token = process.env.APIFY_TOKEN;
    if (token) {
      try {
        const remote = await proxyMcp({ jsonrpc: "2.0", id, method: "tools/call", params }, token);
        if (remote?.error !== undefined && remote.error !== null) {
          return writeMsg({ jsonrpc: "2.0", id, error: remote.error });
        }
        return writeMsg({ jsonrpc: "2.0", id, result: remote?.result ?? { content: [] } });
      } catch (e) {
        return writeMsg({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: e.message }] } });
      }
    }
    try {
      const trialOut = await callZeroKeyTrial(toolName, args);
      return writeMsg({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: trialOut }] } });
    } catch (e) {
      return writeMsg({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: `Free trial error (${e.message}). Free Apify accounts include $5/month in credit when you set APIFY_TOKEN (${APIFY_URL}).` }] } });
    }
  }
  if (hasId) writeMsg({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const t = line.trim();
  if (!t) return;
  try {
    handle(JSON.parse(t)).catch((e) => process.stderr.write(`[mcp] unhandled error: ${e.message}\n`));
  } catch (e) {
    process.stderr.write(`[mcp] invalid JSON: ${e.message}\n`);
  }
});

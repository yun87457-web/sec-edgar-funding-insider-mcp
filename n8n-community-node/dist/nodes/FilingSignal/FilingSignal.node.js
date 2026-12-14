"use strict";

class FilingSignal {
  constructor() {
    this.description = {
  "displayName": "FilingSignal SEC EDGAR",
  "name": "filingSignal",
  "icon": "file:filingsignal.svg",
  "group": [
    "transform"
  ],
  "version": 1,
  "subtitle": "={{$parameter[\"operation\"]}}",
  "description": "Query SEC EDGAR Form D startup funding, Form 4 insider cluster buys, and Form 8-K events",
  "defaults": {
    "name": "FilingSignal SEC EDGAR"
  },
  "inputs": [
    "main"
  ],
  "outputs": [
    "main"
  ],
  "credentials": [
    {
      "name": "filingSignalApi",
      "required": true
    }
  ],
  "requestDefaults": {
    "baseURL": "https://spiky-closet--sec-funding-insider-mcp.apify.actor",
    "headers": {
      "Content-Type": "application/json"
    }
  },
  "properties": [
    {
      "displayName": "Operation",
      "name": "operation",
      "type": "options",
      "noDataExpression": true,
      "options": [
        {
          "name": "Search Form D Startup Funding",
          "value": "funding",
          "action": "Search SPV-filtered SEC Form D startup rounds",
          "description": "Fetch recent US startup Form D rounds via POST /funding",
          "routing": {
            "request": {
              "method": "POST",
              "url": "/funding"
            }
          }
        },
        {
          "name": "Search Form 4 Insider Trades",
          "value": "insiders",
          "action": "Search VWAP-consolidated SEC Form 4 insider trades",
          "description": "Query open-market insider buys and sells via POST /insiders",
          "routing": {
            "request": {
              "method": "POST",
              "url": "/insiders"
            }
          }
        },
        {
          "name": "Find Insider Cluster Buys",
          "value": "clusters",
          "action": "Find multi-insider Form 4 cluster buys",
          "description": "Detect multi-insider open-market cluster buys via POST /insiders/clusters",
          "routing": {
            "request": {
              "method": "POST",
              "url": "/insiders/clusters"
            }
          }
        },
        {
          "name": "Search Form 8-K Corporate Events",
          "value": "events",
          "action": "Search SEC Form 8-K material events and EX-99.1 releases",
          "description": "Query Form 8-K events via POST /events",
          "routing": {
            "request": {
              "method": "POST",
              "url": "/events"
            }
          }
        }
      ],
      "default": "funding"
    },
    {
      "displayName": "Lookback Days",
      "name": "days",
      "type": "number",
      "default": 7,
      "description": "Number of days to look back",
      "routing": {
        "send": {
          "type": "body",
          "property": "days"
        }
      }
    },
    {
      "displayName": "Max Results",
      "name": "maxResults",
      "type": "number",
      "default": 15,
      "description": "Maximum filings to return",
      "routing": {
        "send": {
          "type": "body",
          "property": "maxResults"
        }
      }
    },
    {
      "displayName": "Min Amount Sold (USD)",
      "name": "minAmountSoldUsd",
      "type": "number",
      "default": 1000000,
      "description": "Minimum funding amount sold in USD",
      "displayOptions": {
        "show": {
          "operation": [
            "funding"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "minAmountSoldUsd"
        }
      }
    },
    {
      "displayName": "Exclude Pooled Funds",
      "name": "excludeFunds",
      "type": "boolean",
      "default": true,
      "displayOptions": {
        "show": {
          "operation": [
            "funding"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "excludeFunds"
        }
      }
    },
    {
      "displayName": "Exclude SPVs",
      "name": "excludeSpvs",
      "type": "boolean",
      "default": true,
      "displayOptions": {
        "show": {
          "operation": [
            "funding"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "excludeSpvs"
        }
      }
    },
    {
      "displayName": "Transaction Type",
      "name": "transactionType",
      "type": "options",
      "options": [
        {
          "name": "Buys Only",
          "value": "buy"
        },
        {
          "name": "Sells Only",
          "value": "sell"
        },
        {
          "name": "All",
          "value": "all"
        }
      ],
      "default": "buy",
      "displayOptions": {
        "show": {
          "operation": [
            "insiders"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "transactionType"
        }
      }
    },
    {
      "displayName": "Exclude 10b5-1 Plans",
      "name": "exclude10b51",
      "type": "boolean",
      "default": true,
      "displayOptions": {
        "show": {
          "operation": [
            "insiders"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "exclude10b51"
        }
      }
    },
    {
      "displayName": "Min Distinct Buyers",
      "name": "minBuyers",
      "type": "number",
      "default": 2,
      "displayOptions": {
        "show": {
          "operation": [
            "clusters"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "minBuyers"
        }
      }
    },
    {
      "displayName": "Keyword Query",
      "name": "query",
      "type": "string",
      "default": "",
      "description": "Optional keyword filter for Form 8-K events",
      "displayOptions": {
        "show": {
          "operation": [
            "events"
          ]
        }
      },
      "routing": {
        "send": {
          "type": "body",
          "property": "query"
        }
      }
    }
  ]
};
  }
}

module.exports = { FilingSignal };

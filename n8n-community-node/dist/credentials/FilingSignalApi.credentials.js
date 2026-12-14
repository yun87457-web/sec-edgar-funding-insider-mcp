"use strict";

class FilingSignalApi {
  constructor() {
    this.name = "filingSignalApi";
    this.displayName = "FilingSignal Apify Token";
    this.documentationUrl = "https://github.com/yun87457-web/sec-edgar-funding-insider-mcp";
    this.properties = [
      {
        displayName: "Apify API Token",
        name: "apiToken",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
        description: "Apify Bearer token. Free Apify accounts include $5/month in credit.",
      },
    ];
    this.authenticate = {
      type: "generic",
      properties: {
        headers: {
          Authorization: "=Bearer {{$credentials.apiToken}}",
        },
      },
    };
  }
}

module.exports = { FilingSignalApi };

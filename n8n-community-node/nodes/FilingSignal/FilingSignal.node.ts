import type {
	IDataObject,
	IExecuteFunctions,
	IHttpRequestOptions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const RAPIDAPI_HOST = 'sec-edgar-form-d-funding-form-4-insider-8-k-api.p.rapidapi.com';
const BASE_URL = `https://${RAPIDAPI_HOST}`;

function parseList(value: unknown): string[] {
	if (typeof value !== 'string') return [];
	return value
		.split(',')
		.map((item) => item.trim())
		.filter((item) => item.length > 0);
}

function formatErrorMessage(error: unknown): string {
	const err = error as { httpCode?: number | string; message?: string };
	const code = Number(err?.httpCode);
	if (code === 401 || code === 403) {
		return 'Authentication failed. Check your RapidAPI key and active subscription to SEC EDGAR (FilingSignal).';
	}
	if (code === 429) {
		return 'Rate limit or monthly quota reached on RapidAPI. Wait briefly or upgrade your plan.';
	}
	return err?.message || 'SEC EDGAR (FilingSignal) request failed';
}

export class FilingSignal implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'SEC EDGAR (FilingSignal)',
		name: 'filingSignal',
		icon: { light: 'file:filingsignal.svg', dark: 'file:filingsignal.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Query SEC EDGAR filings, XBRL financials, Form D rounds, Form 4 insiders, 13F holdings, 8-K events, and 10-K risk diffs',
		defaults: {
			name: 'SEC EDGAR (FilingSignal)',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'filingSignalApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Company & Financial',
						value: 'company',
					},
					{
						name: 'Filing & Risk',
						value: 'filing',
					},
					{
						name: 'Funding',
						value: 'funding',
					},
					{
						name: 'Ownership & Insider',
						value: 'ownership',
					},
				],
				default: 'ownership',
			},
			// Company operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['company'],
					},
				},
				options: [
					{
						name: 'Get Company Dossier',
						value: 'ticker',
						action: 'Get single call company dossier',
						description: 'Fetch financials, 8-K events, and Form 4 trades for one ticker',
					},
					{
						name: 'Get Financials (XBRL)',
						value: 'financials',
						action: 'Get normalized XBRL financials',
						description: 'Fetch annual and quarterly 3-statement XBRL financials',
					},
					{
						name: 'Screen Stocks (XBRL)',
						value: 'screener',
						action: 'Screen us stocks via XBRL frames',
						description: 'Rank US public companies by an XBRL metric and period',
					},
				],
				default: 'ticker',
			},
			// Filing operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['filing'],
					},
				},
				options: [
					{
						name: 'Get Risk Factor Diff',
						value: 'riskDiff',
						action: 'Get year over year 10 k risk diff',
						description: 'Compare year-over-year 10-K Item 1A risk factors deterministically',
					},
					{
						name: 'Search',
						value: 'filings',
						action: 'Search sec filings',
						description: 'Search 10-K, 10-Q, S-1, DEF 14A, and other EDGAR filings',
					},
					{
						name: 'Search Form 8-K Events',
						value: 'events',
						action: 'Search form 8 k corporate events',
						description: 'Fetch Form 8-K material events and EX-99.1 releases',
					},
					{
						name: 'Search Sections',
						value: 'sections',
						action: 'Extract toc filtered filing sections',
						description: 'Extract 10-K and 10-Q sections and RAG-ready chunks',
					},
				],
				default: 'filings',
			},
			// Funding operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['funding'],
					},
				},
				options: [
					{
						name: 'Search Form D Funding',
						value: 'funding',
						action: 'Search form d startup funding rounds',
						description: 'Find recent SPV-filtered and fund-filtered Form D startup rounds',
					},
				],
				default: 'funding',
			},
			// Ownership operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['ownership'],
					},
				},
				options: [
					{
						name: 'Find Insider Cluster Buys',
						value: 'clusters',
						action: 'Find multi insider form 4 cluster buys',
						description: 'Detect multi-insider open-market cluster buys',
					},
					{
						name: 'Search 13D/13G Activist Stakes',
						value: 'activist',
						action: 'Search schedule 13d and 13g stakes',
						description: 'Find activist and 5%+ beneficial ownership filings',
					},
					{
						name: 'Search 13F Holdings',
						value: 'holdings',
						action: 'Search form 13f institutional holdings',
						description: 'Query quarterly Form 13F-HR holdings by manager CIK or holding name',
					},
					{
						name: 'Search Form 4 Insider Trades',
						value: 'insiders',
						action: 'Search form 4 insider trades',
						description: 'Query VWAP-consolidated Form 4 insider buys and sells',
					},
				],
				default: 'holdings',
			},
			// Required parameters
			{
				displayName: 'Ticker Symbol',
				name: 'symbol',
				type: 'string',
				default: 'NVDA',
				required: true,
				description: 'Public US stock ticker symbol (for example, NVDA or AAPL)',
				displayOptions: {
					show: {
						resource: ['company'],
						operation: ['ticker'],
					},
				},
			},
			{
				displayName: 'Tickers',
				name: 'requiredTickers',
				type: 'string',
				default: 'AAPL',
				required: true,
				description: 'Comma-separated stock ticker symbols (for example, AAPL, JPM)',
				displayOptions: {
					show: {
						operation: ['financials', 'sections', 'riskDiff'],
					},
				},
			},
			{
				displayName: 'Metric',
				name: 'metric',
				type: 'string',
				default: 'revenue',
				required: true,
				description: 'XBRL metric to screen (for example, revenue, netIncome, assets)',
				displayOptions: {
					show: {
						resource: ['company'],
						operation: ['screener'],
					},
				},
			},
			{
				displayName: 'Period',
				name: 'period',
				type: 'string',
				default: 'CY2025',
				required: true,
				description: 'SEC XBRL Frame period (for example, CY2025 or CY2025Q3)',
				displayOptions: {
					show: {
						resource: ['company'],
						operation: ['screener'],
					},
				},
			},
			// Additional Fields per operation
			{
				displayName: 'Additional Fields',
				name: 'tickerOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['company'],
						operation: ['ticker'],
					},
				},
				options: [
					{
						displayName: 'Lookback Days',
						name: 'days',
						type: 'number',
						default: 60,
						description: 'Number of calendar days to include in the dossier',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'financialsOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['company'],
						operation: ['financials'],
					},
				},
				options: [
					{
						displayName: 'Max Annual Years',
						name: 'maxAnnualYears',
						type: 'number',
						default: 4,
						description: 'Number of annual fiscal years to return',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'screenerOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['company'],
						operation: ['screener'],
					},
				},
				options: [
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Sort Order',
						name: 'sortOrder',
						type: 'options',
						options: [
							{ name: 'Ascending', value: 'asc' },
							{ name: 'Descending', value: 'desc' },
						],
						default: 'desc',
						description: 'Sort order for screened companies',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'fundingOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['funding'],
						operation: ['funding'],
					},
				},
				options: [
					{
						displayName: 'Exclude Pooled Funds',
						name: 'excludeFunds',
						type: 'boolean',
						default: true,
						description: 'Whether to exclude investment funds and REITs',
					},
					{
						displayName: 'Exclude SPVs',
						name: 'excludeSpvs',
						type: 'boolean',
						default: true,
						description: 'Whether to exclude special purpose vehicles',
					},
					{
						displayName: 'Lookback Days',
						name: 'days',
						type: 'number',
						default: 7,
						description: 'Number of calendar days to look back',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Min Amount Sold (USD)',
						name: 'minAmountSoldUsd',
						type: 'number',
						default: 0,
						description: 'Optional minimum dollar amount sold (0 disables filter)',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'insidersOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['ownership'],
						operation: ['insiders'],
					},
				},
				options: [
					{
						displayName: 'Exclude 10b5-1 Plans',
						name: 'exclude10b51',
						type: 'boolean',
						default: false,
						description: 'Whether to exclude Rule 10b5-1 pre-scheduled insider trades',
					},
					{
						displayName: 'Lookback Days',
						name: 'days',
						type: 'number',
						default: 7,
						description: 'Number of calendar days to look back',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Open Market Only',
						name: 'openMarketOnly',
						type: 'boolean',
						default: true,
						description: 'Whether to return only open-market purchases and sales',
					},
					{
						displayName: 'Tickers',
						name: 'tickers',
						type: 'string',
						default: '',
						description: 'Comma-separated stock ticker symbols (for example, NVDA, AAPL)',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'clustersOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['ownership'],
						operation: ['clusters'],
					},
				},
				options: [
					{
						displayName: 'Lookback Days',
						name: 'days',
						type: 'number',
						default: 14,
						description: 'Number of calendar days to look back',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Min Distinct Buyers',
						name: 'minBuyers',
						type: 'number',
						default: 2,
						description: 'Minimum number of distinct insiders buying',
					},
					{
						displayName: 'Net Buy Only',
						name: 'netBuyOnly',
						type: 'boolean',
						default: true,
						description: 'Whether to include only clusters with net positive buying',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'activistOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['ownership'],
						operation: ['activist'],
					},
				},
				options: [
					{
						displayName: 'Lookback Days',
						name: 'days',
						type: 'number',
						default: 14,
						description: 'Number of calendar days to look back',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Min Percent Owned',
						name: 'minPercentOwned',
						type: 'number',
						default: 0,
						description: 'Optional minimum ownership percentage (0 disables filter)',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'holdingsOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['ownership'],
						operation: ['holdings'],
					},
				},
				options: [
					{
						displayName: 'Holding Filter',
						name: 'holdingQuery',
						type: 'string',
						default: '',
						description: 'Optional issuer name or CUSIP fragment to filter 13F positions',
					},
					{
						displayName: 'Manager CIK',
						name: 'cik',
						type: 'string',
						default: '0001067983',
						description: 'Institutional manager CIK (for example, 0001067983 for Berkshire Hathaway)',
					},
					{
						displayName: 'Top Holdings',
						name: 'topHoldings',
						type: 'number',
						default: 15,
						description: 'Maximum positions to return per 13F filing',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'eventsOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['filing'],
						operation: ['events'],
					},
				},
				options: [
					{
						displayName: '8-K Item Codes',
						name: 'items',
						type: 'string',
						default: '',
						description: 'Optional comma-separated 8-K item codes (for example, 1.01, 2.02)',
					},
					{
						displayName: 'Include Exhibits',
						name: 'includeExhibits',
						type: 'boolean',
						default: true,
						description: 'Whether to include linked EX-99.1 exhibit metadata',
					},
					{
						displayName: 'Lookback Days',
						name: 'days',
						type: 'number',
						default: 7,
						description: 'Number of calendar days to look back',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Tickers',
						name: 'tickers',
						type: 'string',
						default: '',
						description: 'Comma-separated stock ticker symbols (for example, AAPL, MSFT)',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'filingsOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['filing'],
						operation: ['filings'],
					},
				},
				options: [
					{
						displayName: 'Form Types',
						name: 'forms',
						type: 'string',
						default: '10-K',
						description: 'Comma-separated SEC form types (for example, 10-K, 10-Q, S-1)',
					},
					{
						displayName: 'Keyword Query',
						name: 'query',
						type: 'string',
						default: '',
						description: 'Optional text query for filtering filings',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Tickers',
						name: 'tickers',
						type: 'string',
						default: '',
						description: 'Comma-separated stock ticker symbols (for example, NVDA, AAPL)',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'sectionsOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['filing'],
						operation: ['sections'],
					},
				},
				options: [
					{
						displayName: 'Chunk Size',
						name: 'chunkSize',
						type: 'number',
						default: 0,
						description: 'Optional RAG chunk character size (0 disables chunking)',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
					{
						displayName: 'Max Section Chars',
						name: 'maxSectionChars',
						type: 'number',
						default: 6000,
						description: 'Maximum characters returned per extracted section',
					},
					{
						displayName: 'Target Sections',
						name: 'targetSections',
						type: 'string',
						default: '1A',
						description: 'Comma-separated filing section IDs (for example, 1A, 7)',
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'riskDiffOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['filing'],
						operation: ['riskDiff'],
					},
				},
				options: [
					{
						displayName: 'Max Diff Items',
						name: 'maxDiffItems',
						type: 'number',
						default: 10,
						description: 'Maximum changed risk items to return',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 25,
						typeOptions: { minValue: 1, maxValue: 100 },
						description: 'Maximum number of records to return',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;
				let requestOptions: IHttpRequestOptions;

				if (operation === 'ticker') {
					const symbol = (this.getNodeParameter('symbol', i) as string).trim().toUpperCase();
					const opts = this.getNodeParameter('tickerOptions', i, {}) as IDataObject;
					requestOptions = {
						method: 'GET',
						url: `${BASE_URL}/ticker/${encodeURIComponent(symbol)}`,
						qs: { days: Number(opts.days ?? 60) },
						headers: { 'x-rapidapi-host': RAPIDAPI_HOST },
						json: true,
					};
				} else {
					const body: IDataObject = {};
					let path = '/funding';

					switch (operation) {
						case 'funding': {
							path = '/funding';
							const opts = this.getNodeParameter('fundingOptions', i, {}) as IDataObject;
							body.days = Number(opts.days ?? 7);
							body.excludeFunds = opts.excludeFunds ?? true;
							body.excludeSpvs = opts.excludeSpvs ?? true;
							body.maxResults = Number(opts.maxResults ?? 25);
							const minAmount = Number(opts.minAmountSoldUsd ?? 0);
							if (minAmount > 0) body.minAmountSoldUsd = minAmount;
							break;
						}
						case 'insiders': {
							path = '/insiders';
							const opts = this.getNodeParameter('insidersOptions', i, {}) as IDataObject;
							const tickers = parseList(opts.tickers);
							if (tickers.length > 0) body.tickers = tickers;
							body.days = Number(opts.days ?? 7);
							body.openMarketOnly = opts.openMarketOnly ?? true;
							body.exclude10b51 = opts.exclude10b51 ?? false;
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'clusters': {
							path = '/insiders/clusters';
							const opts = this.getNodeParameter('clustersOptions', i, {}) as IDataObject;
							body.days = Number(opts.days ?? 14);
							body.minBuyers = Number(opts.minBuyers ?? 2);
							body.netBuyOnly = opts.netBuyOnly ?? true;
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'events': {
							path = '/events';
							const opts = this.getNodeParameter('eventsOptions', i, {}) as IDataObject;
							const tickers = parseList(opts.tickers);
							const itemCodes = parseList(opts.items);
							if (tickers.length > 0) body.tickers = tickers;
							if (itemCodes.length > 0) body.items = itemCodes;
							body.days = Number(opts.days ?? 7);
							body.includeExhibits = opts.includeExhibits ?? true;
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'financials': {
							path = '/financials';
							const opts = this.getNodeParameter('financialsOptions', i, {}) as IDataObject;
							body.tickers = parseList(this.getNodeParameter('requiredTickers', i) as string);
							body.maxAnnualYears = Number(opts.maxAnnualYears ?? 4);
							break;
						}
						case 'activist': {
							path = '/activist';
							const opts = this.getNodeParameter('activistOptions', i, {}) as IDataObject;
							body.days = Number(opts.days ?? 14);
							const minPct = Number(opts.minPercentOwned ?? 0);
							if (minPct > 0) body.minPercentOwned = minPct;
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'holdings': {
							path = '/holdings';
							const opts = this.getNodeParameter('holdingsOptions', i, {}) as IDataObject;
							const cik = typeof opts.cik === 'string' ? opts.cik.trim() : '';
							const holdingQuery =
								typeof opts.holdingQuery === 'string' ? opts.holdingQuery.trim() : '';
							if (cik.length > 0) body.cik = cik;
							if (holdingQuery.length > 0) body.holdingQuery = holdingQuery;
							body.topHoldings = Number(opts.topHoldings ?? 15);
							break;
						}
						case 'filings': {
							path = '/filings';
							const opts = this.getNodeParameter('filingsOptions', i, {}) as IDataObject;
							const tickers = parseList(opts.tickers);
							const forms = parseList(opts.forms);
							const query = typeof opts.query === 'string' ? opts.query.trim() : '';
							if (tickers.length > 0) body.tickers = tickers;
							if (forms.length > 0) body.forms = forms;
							if (query.length > 0) body.query = query;
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'sections': {
							path = '/sections';
							const opts = this.getNodeParameter('sectionsOptions', i, {}) as IDataObject;
							body.tickers = parseList(this.getNodeParameter('requiredTickers', i) as string);
							const sections = parseList(opts.targetSections);
							if (sections.length > 0) body.targetSections = sections;
							const chunkSize = Number(opts.chunkSize ?? 0);
							if (chunkSize > 0) body.chunkSize = chunkSize;
							body.maxSectionChars = Number(opts.maxSectionChars ?? 6000);
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'riskDiff': {
							path = '/risk-diff';
							const opts = this.getNodeParameter('riskDiffOptions', i, {}) as IDataObject;
							body.tickers = parseList(this.getNodeParameter('requiredTickers', i) as string);
							body.maxDiffItems = Number(opts.maxDiffItems ?? 10);
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						case 'screener': {
							path = '/screener';
							const opts = this.getNodeParameter('screenerOptions', i, {}) as IDataObject;
							body.metric = (this.getNodeParameter('metric', i) as string).trim();
							body.period = (this.getNodeParameter('period', i) as string).trim();
							body.sortOrder = String(opts.sortOrder ?? 'desc');
							body.maxResults = Number(opts.maxResults ?? 25);
							break;
						}
						default:
							throw new NodeOperationError(this.getNode(), `Unsupported operation: ${operation}`, {
								itemIndex: i,
							});
					}

					requestOptions = {
						method: 'POST',
						url: `${BASE_URL}${path}`,
						body,
						headers: {
							'x-rapidapi-host': RAPIDAPI_HOST,
							'Content-Type': 'application/json',
						},
						json: true,
					};
				}

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'filingSignalApi',
					requestOptions,
				)) as IDataObject | IDataObject[];

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(response),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: formatErrorMessage(error) },
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), formatErrorMessage(error), {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}

import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

const RAPIDAPI_HOST = 'sec-edgar-form-d-funding-form-4-insider-8-k-api.p.rapidapi.com';

export class FilingSignalApi implements ICredentialType {
	name = 'filingSignalApi';

	displayName = 'SEC EDGAR (FilingSignal) API';

	icon: Icon = { light: 'file:filingsignal.svg', dark: 'file:filingsignal.dark.svg' };

	documentationUrl =
		'https://rapidapi.com/HYunLe/api/sec-edgar-form-d-funding-form-4-insider-8-k-api';

	properties: INodeProperties[] = [
		{
			displayName: 'RapidAPI Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your RapidAPI key subscribed to SEC EDGAR (FilingSignal). The free plan includes 150 calls per month.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-rapidapi-key': '={{$credentials.apiKey}}',
				'x-rapidapi-host': RAPIDAPI_HOST,
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: `https://${RAPIDAPI_HOST}`,
			url: '/holdings',
			method: 'GET',
			qs: {
				cik: '0001067983',
				topHoldings: 1,
			},
		},
	};
}

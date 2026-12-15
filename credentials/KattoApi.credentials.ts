import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class KattoApi implements ICredentialType {
	name = 'kattoApi';

	displayName = 'Katto API';

	icon: Icon = { light: 'file:katto.svg', dark: 'file:katto.dark.svg' };

	documentationUrl = 'https://katto.tech/docs/api';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your Katto API key (sk_live_...). Create one at https://katto.tech/dashboard/api-keys. A key can be scoped read-only to reduce blast radius.',
		},
	];

	// Sent on every request made by nodes using this credential.
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// "Test" button in the credential UI: introspect the account.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://katto.tech/api/v1',
			url: '/me',
		},
	};
}

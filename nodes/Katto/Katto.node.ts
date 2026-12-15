import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

export class Katto implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Katto',
		name: 'katto',
		icon: { light: 'file:katto.svg', dark: 'file:katto.dark.svg' },
		group: ['transform'],
		version: 1,
		usableAsTool: true,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Turn long videos, podcasts and Twitch VODs into scored, captioned 9:16 clips',
		defaults: { name: 'Katto' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'kattoApi', required: true }],
		requestDefaults: {
			baseURL: 'https://katto.tech/api/v1',
			headers: { 'Content-Type': 'application/json' },
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Job', value: 'job' },
					{ name: 'Account', value: 'account' },
				],
				default: 'job',
			},

			// ---------------- Job operations ----------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['job'] } },
				options: [
					{
						name: 'Cancel',
						value: 'cancel',
						action: 'Cancel a running job and refund the slot',
						routing: { request: { method: 'DELETE', url: '=/jobs/{{$parameter.jobId}}' } },
					},
					{
						name: 'Create',
						value: 'create',
						action: 'Create a clip job from a video URL',
						routing: { request: { method: 'POST', url: '/jobs' } },
					},
					{
						name: 'Get',
						value: 'get',
						action: 'Get a job and its status',
						routing: { request: { method: 'GET', url: '=/jobs/{{$parameter.jobId}}' } },
					},
					{
						name: 'Get Clips',
						value: 'getClips',
						action: 'Get the finished clips of a job',
						routing: { request: { method: 'GET', url: '=/jobs/{{$parameter.jobId}}/clips' } },
					},
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get many jobs',
						routing: { request: { method: 'GET', url: '/jobs' } },
					},
					{
						name: 'Get Transcript',
						value: 'getTranscript',
						action: 'Get the timestamped transcript of a job',
						routing: { request: { method: 'GET', url: '=/jobs/{{$parameter.jobId}}/transcript' } },
					},
				],
				default: 'create',
			},

			// Create: video URL
			{
				displayName: 'Video URL',
				name: 'url',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://www.youtube.com/watch?v=...',
				description: 'Video link to clip (YouTube, Twitch, Kick, Vimeo, Zoom, Google Drive, Dropbox, Loom, LinkedIn, Facebook, Rumble, Dailymotion, Medal.tv) or a direct video file link',
				displayOptions: { show: { resource: ['job'], operation: ['create'] } },
				routing: { request: { body: { url: '={{$value}}' } } },
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: { show: { resource: ['job'], operation: ['create'] } },
				options: [
					{
						displayName: 'Webhook URL',
						name: 'webhookUrl',
						type: 'string',
						default: '',
						description:
							'A signed (HMAC-SHA256) completion callback is delivered here instead of polling',
						routing: {
							request: {
								body: { webhook_url: '={{$value || undefined}}' },
							},
						},
					},
				],
			},

			// Job ID (get / getClips / getTranscript / cancel)
			{
				displayName: 'Job ID',
				name: 'jobId',
				type: 'string',
				required: true,
				default: '',
				displayOptions: {
					show: {
						resource: ['job'],
						operation: ['get', 'getClips', 'getTranscript', 'cancel'],
					},
				},
			},

			// ---------------- Account operations ----------------
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['account'] } },
				options: [
					{
						name: 'Get Usage',
						value: 'getUsage',
						action: 'Get plan and remaining monthly video quota',
						routing: { request: { method: 'GET', url: '/usage' } },
					},
					{
						name: 'Get',
						value: 'getMe',
						action: 'Get the account',
						routing: { request: { method: 'GET', url: '/me' } },
					},
				],
				default: 'getUsage',
			},
		],
	};
}

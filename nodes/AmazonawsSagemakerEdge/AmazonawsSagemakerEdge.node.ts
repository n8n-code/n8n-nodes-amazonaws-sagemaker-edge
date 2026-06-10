import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsSagemakerEdge implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Sagemaker Edge',
		name: 'N8nDevAmazonawsSagemakerEdge',
		icon: { light: 'file:./amazonaws-sagemaker-edge.png', dark: 'file:./amazonaws-sagemaker-edge.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'SageMaker Edge Manager dataplane service for active agent communication.',
		defaults: { name: 'Amazonaws Sagemaker Edge' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsSagemakerEdgeApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}

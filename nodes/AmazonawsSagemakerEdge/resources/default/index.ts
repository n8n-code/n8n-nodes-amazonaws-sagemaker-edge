import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Get Deployments",
					"value": "Get Deployments",
					"action": "Get Deployments",
					"description": "Use to get the active deployments from a device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetDeployments"
						}
					}
				},
				{
					"name": "Get Device Registration",
					"value": "Get Device Registration",
					"action": "Get Device Registration",
					"description": "Use to check if a device is registered with SageMaker Edge Manager.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/GetDeviceRegistration"
						}
					}
				},
				{
					"name": "Send Heartbeat",
					"value": "Send Heartbeat",
					"action": "Send Heartbeat",
					"description": "Use to get the current status of devices registered on SageMaker Edge Manager.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/SendHeartbeat"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /GetDeployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Name",
			"name": "DeviceName",
			"type": "string",
			"default": "",
			"description": "The unique name of the device you want to get the configuration of active deployments from.",
			"routing": {
				"send": {
					"property": "DeviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Fleet Name",
			"name": "DeviceFleetName",
			"type": "string",
			"default": "",
			"description": "The name of the fleet that the device belongs to.",
			"routing": {
				"send": {
					"property": "DeviceFleetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Deployments"
					]
				}
			}
		},
		{
			"displayName": "POST /GetDeviceRegistration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Registration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Name",
			"name": "DeviceName",
			"type": "string",
			"default": "",
			"description": "The unique name of the device you want to get the registration status from.",
			"routing": {
				"send": {
					"property": "DeviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Registration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Fleet Name",
			"name": "DeviceFleetName",
			"type": "string",
			"default": "",
			"description": "The name of the fleet that the device belongs to.",
			"routing": {
				"send": {
					"property": "DeviceFleetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Registration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Device Registration"
					]
				}
			}
		},
		{
			"displayName": "POST /SendHeartbeat",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"displayName": "Agent Metrics",
			"name": "AgentMetrics",
			"type": "json",
			"default": "[\n  {\n    \"MetricName\": {},\n    \"Value\": {},\n    \"Timestamp\": {}\n  }\n]",
			"description": "For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.",
			"routing": {
				"send": {
					"property": "AgentMetrics",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"displayName": "Models",
			"name": "Models",
			"type": "json",
			"default": "[\n  {\n    \"ModelVersion\": {},\n    \"LatestSampleTime\": {},\n    \"LatestInference\": {},\n    \"ModelMetrics\": {}\n  }\n]",
			"description": "Returns a list of models deployed on the the device.",
			"routing": {
				"send": {
					"property": "Models",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Agent Version",
			"name": "AgentVersion",
			"type": "string",
			"default": "",
			"description": "Returns the version of the agent.",
			"routing": {
				"send": {
					"property": "AgentVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Name",
			"name": "DeviceName",
			"type": "string",
			"default": "",
			"description": "The unique name of the device.",
			"routing": {
				"send": {
					"property": "DeviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Fleet Name",
			"name": "DeviceFleetName",
			"type": "string",
			"default": "",
			"description": "The name of the fleet that the device belongs to.",
			"routing": {
				"send": {
					"property": "DeviceFleetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"displayName": "Deployment Result",
			"name": "DeploymentResult",
			"type": "json",
			"default": "{\n  \"DeploymentStatus\": {},\n  \"DeploymentStatusMessage\": {},\n  \"DeploymentStartTime\": {},\n  \"DeploymentEndTime\": {},\n  \"DeploymentModels\": {}\n}",
			"description": "Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.",
			"routing": {
				"send": {
					"property": "DeploymentResult",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Send Heartbeat"
					]
				}
			}
		},
];

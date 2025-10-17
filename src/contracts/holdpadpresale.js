export const holdpadPresaleAbi = [
	{
		"inputs": [
			{
				"internalType": "address[7]",
				"name": "presaleDataAddress",
				"type": "address[7]"
			},
			{
				"internalType": "uint256[24]",
				"name": "presaleDataUint",
				"type": "uint256[24]"
			},
			{
				"internalType": "string[11]",
				"name": "presaleDataString",
				"type": "string[11]"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "affilateAddress",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "ClaimAffilate",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "ClaimRefund",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "ClaimToken",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "EmergencyWithdraw",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "address",
				"name": "affilateAddress",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "affilateAmount",
				"type": "uint256"
			}
		],
		"name": "PresaleBuy",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "PresaleCancel",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "PresaleCreated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			}
		],
		"name": "PresaleRelease",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "addresses",
				"type": "address[]"
			}
		],
		"name": "addWhitelistAddress",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "affilateAddress",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "buyTokens",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "cancel",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "claimAffilate",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "claimRefund",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "start",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "end",
				"type": "uint256"
			}
		],
		"name": "claimRefundContributor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "claimToken",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "start",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "end",
				"type": "uint256"
			}
		],
		"name": "claimTokenContributor",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "clearStuckBalance",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "TokenAddress",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "clearStuckToken",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "emergencyWithdraw",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "finalize",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getAllData",
		"outputs": [
			{
				"components": [
					{
						"internalType": "string[]",
						"name": "additionalData",
						"type": "string[]"
					},
					{
						"internalType": "address[]",
						"name": "addressData",
						"type": "address[]"
					},
					{
						"internalType": "uint256[]",
						"name": "launchpadData",
						"type": "uint256[]"
					},
					{
						"internalType": "string[]",
						"name": "badgeData",
						"type": "string[]"
					},
					{
						"internalType": "address[]",
						"name": "whitelistData",
						"type": "address[]"
					},
					{
						"components": [
							{
								"internalType": "address",
								"name": "user",
								"type": "address"
							},
							{
								"internalType": "uint256",
								"name": "totalBuy",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalUnlockedAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalRefund",
								"type": "uint256"
							}
						],
						"internalType": "struct HoldPadPresale.UserInfo[]",
						"name": "contributorData",
						"type": "tuple[]"
					},
					{
						"components": [
							{
								"internalType": "address",
								"name": "affilate",
								"type": "address"
							},
							{
								"internalType": "uint256",
								"name": "affilateAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "affilateReward",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "affilateClaim",
								"type": "uint256"
							}
						],
						"internalType": "struct HoldPadPresale.AffilateInfo[]",
						"name": "affilateData",
						"type": "tuple[]"
					},
					{
						"components": [
							{
								"internalType": "uint256",
								"name": "launchpadType",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "presalePublic",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "raised",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "tokenSold",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalContributor",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalAffilate",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalAffilateAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalAffilateReward",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "totalwhitelist",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "lockerId",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "tokenDistribution",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "tgeDate",
								"type": "uint256"
							},
							{
								"internalType": "address",
								"name": "pairAddress",
								"type": "address"
							},
							{
								"internalType": "address",
								"name": "WETH",
								"type": "address"
							},
							{
								"internalType": "bool",
								"name": "presaleRelease",
								"type": "bool"
							},
							{
								"internalType": "bool",
								"name": "presaleClose",
								"type": "bool"
							},
							{
								"internalType": "uint256",
								"name": "tokenPresaleAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "tokenFeeAmount",
								"type": "uint256"
							},
							{
								"internalType": "uint256",
								"name": "tokenLiquidityAmount",
								"type": "uint256"
							}
						],
						"internalType": "struct HoldPadPresale.PresaleData",
						"name": "saleData",
						"type": "tuple"
					}
				],
				"internalType": "struct HoldPadPresale.ArrayData",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			}
		],
		"name": "getClaimableAffilate",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			}
		],
		"name": "getClaimableToken",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "beneficiary",
				"type": "address"
			}
		],
		"name": "getUserData",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "contributorIndex",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "affilateIndex",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "tokenClaimable",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "affilateClaimable",
						"type": "uint256"
					}
				],
				"internalType": "struct HoldPadPresale.UserData",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "addresses",
				"type": "address[]"
			}
		],
		"name": "removeWhitelistAddress",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bool",
				"name": "_status",
				"type": "bool"
			}
		],
		"name": "setEmergencyWithdraw",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_whitelist",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "_presalePublic",
				"type": "uint256"
			}
		],
		"name": "setPublic",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string[]",
				"name": "presaleDataBadge",
				"type": "string[]"
			}
		],
		"name": "updateBadge",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string[10]",
				"name": "presaleDataString",
				"type": "string[10]"
			}
		],
		"name": "updateInfo",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"stateMutability": "payable",
		"type": "receive"
	}
]
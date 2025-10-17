export const assistAddress = '0x2f17cf3837eb56984c3e8f13193dda1d6afdf569'
export const assistAbi = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "user",
				"type": "address"
			}
		],
		"name": "userView",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "ethAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "hpadAmount",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "hpadUnclaimed",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "hpadEarned",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "hpadTotalDividend",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "hpadTotalDistributed",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "hpadTotalUnclaimed",
						"type": "uint256"
					}
				],
				"internalType": "struct HPAD_Assist.Views",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
]
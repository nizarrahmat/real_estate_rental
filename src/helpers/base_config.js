export const BASE_URL = window.location.origin + '/';
export const CHAIN_ID = 5;
export const RPC_URL = "https://goerli.blockpi.network/v1/rpc/public";
// export const RPC_URL = "https://ethereum.blockpi.network/v1/rpc/public";

let EtherscanLink = [{
  1: "https://etherscan.io/" 
  ,3:"https://ropsten.etherscan.io/"
  ,5:"https://goerli.etherscan.io/"
  ,42:"https://kovan.etherscan.io/"
  ,56:"https://bscscan.com/"
  ,97:"https://testnet.bscscan.com/"
}];


let LaunchpadTypeData = {
	1 : [
			{'text':'Presale','value':0,'factoryAddress' : ''}
			// ,{'text':'Fair Launch','value':1,'factoryAddress' : ''}
		]
	, 5 : [
			{'text':'Presale','value':0,'factoryAddress' : '0x5517d9f179401Eab63783EeF70fE4d03696C695D'}
			// ,{'text':'Fair Launch','value':1,'factoryAddress' : ''}
		]
};

let CurrenciesData = {
	1 : [
			{'text':'ETH','address':'0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2','value':0}
			,{'text':'USDT','address':'0xdAC17F958D2ee523a2206206994597C13D831ec7','value':1}
			,{'text':'USDC','address':'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48','value':2}
		]
	, 5 : [
			{'text':'ETH','address':'0xB4FBF271143F4FBf7B91A5ded31805e42b2208d6','value':0}
			,{'text':'USDT','address':'0xC2C527C0CACF457746Bd31B2a698Fe89de2b6d49','value':1}
			,{'text':'USDC','address':'0x07865c6E87B9F70255377e024ace6630C1Eaa37F','value':2}
		]
};

let FeeOptionData = {
	1 : [
			{'text':'5% ETH raised','value':0,'tokenFee':0,'nativeFee':5}
			,{'text':'2% ETH raised + 2% token sold','value':1,'tokenFee':2,'nativeFee':2}
		]
	, 5 : [
			{'text':'5% ETH raised','value':0,'tokenFee':0,'nativeFee':5}
			,{'text':'2% ETH raised + 2% token sold','value':1,'tokenFee':2,'nativeFee':2}
		]
};

let ListingOptionData = {
	1 : [
			{'text':'Auto Listing','value':0}
			,{'text':'Manual Listing','value':1}
		]
	, 5 : [
			{'text':'Auto Listing','value':0}
			,{'text':'Manual Listing','value':1}
		]
};

let AffilateOptionData = {
	1 : [
			{'text':'Disable Affiliate','value':0}
			,{'text':'Enable Affiliate','value':1}
		]
	, 5 : [
			{'text':'Disable Affiliate','value':0}
			,{'text':'Enable Affiliate','value':1}
		]
};

let WhitelistOptionData = {
	1 : [
			{'text':'Disable','value':0,'sale_type':'Public'}
			,{'text':'Enable','value':1,'sale_type':'Whitelist'}
		]
	, 5 : [
			{'text':'Disable','value':0,'sale_type':'Public'}
			,{'text':'Enable','value':1,'sale_type':'Whitelist'}
		]
};


let RemainingTokenData = {
	1 : [
			{'label':'Refund','value':0}
			,{'label':'Burn','value':1}
		]
	, 5 : [
			{'label':'Refund','value':0}
			,{'label':'Burn','value':1}
		]
};

let RouterData = {
	1 : [
			{'label':'Uniswap','address':'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D','value':0}
			,{'label':'Sushiswap','address':'0xdAC17F958D2ee523a2206206994597C13D831ec7','value':1}
			,{'label':'Pancakeswap','address':'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48','value':2}
		]
	, 5 : [
			{'label':'Uniswap','address':'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D','value':0}
		]
};

let SafeLiquidityData = {
	1 : [
			{'label':'Lock','value':0}
			,{'label':'Burn','value':1}
		]
	, 5 : [
			{'label':'Lock','value':0}
			,{'label':'Burn','value':1}
		]
};



let CurrenciesMapData = {
	1 : {
		'0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2' : {'text':'ETH','address':'0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2','value':0},
		'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' : {'text':'USDT','address':'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48','value':1},
		'0x2f3A40A3db8a7e3D09B0adfEfbCe4f6F81927557' : {'text':'USDC','address':'0x2f3A40A3db8a7e3D09B0adfEfbCe4f6F81927557','value':2},
		
		
	}
	
	,5 : {
		'0xB4FBF271143F4FBf7B91A5ded31805e42b2208d6' : {'text':'ETH','address':'0xB4FBF271143F4FBf7B91A5ded31805e42b2208d6','value':0},
		'0xC2C527C0CACF457746Bd31B2a698Fe89de2b6d49' : {'text':'USDT','address':'0xC2C527C0CACF457746Bd31B2a698Fe89de2b6d49','value':1},
		'0x07865c6E87B9F70255377e024ace6630C1Eaa37F' : {'text':'USDC','address':'0x07865c6E87B9F70255377e024ace6630C1Eaa37F','value':2},
		
		
	}
};

let RouterMapData = {
	1 : {
		'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D' : {'text':'Uniswap','address':'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D','value':0},
		'0xdAC17F958D2ee523a2206206994597C13D831ec7' : {'text':'Sushiswap','address':'0xdAC17F958D2ee523a2206206994597C13D831ec7','value':1},
		'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' : {'text':'Pancakeswap','address':'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48','value':2},
	}
	
	,5 : {
		'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D' : {'text':'Uniswap','address':'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D','value':0}		
	}
};

let NetworkData = {
  'eth' : {'id' : 1, 'rpcUrls' : 'https://blockpi.network/v1/rpc/public','explorer':'https://etherscan.io/', 'network' : 'Ethereum Mainnet'},
  'goerli' : {'id' : 5, 'rpcUrls' : 'https://goerli.blockpi.network/v1/rpc/public','explorer':'https://goerli.etherscan.io/', 'network' : 'Goerli test network'},
}


let LockerData = {
	1 : {'address' : '0x8870112e03FA97D261fF64B2575C6d55773260B2'},
	5 : {'address' : '0x8870112e03FA97D261fF64B2575C6d55773260B2'},
};


let FactoryMapData = {
	1 : {
		'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D' : {'text':'Uniswap','address':'0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D','value':0},
		'0xdAC17F958D2ee523a2206206994597C13D831ec7' : {'text':'Sushiswap','address':'0xdAC17F958D2ee523a2206206994597C13D831ec7','value':1},
		'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' : {'text':'Pancakeswap','address':'0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48','value':2},
	}
	
	,5 : {
		'0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f' : {'text':'Uniswap','address':'0x5C69bEe701ef814a2B6a3EDD4B1652CB9cc5aA6f','value':0}		
	}
};
export const ETHERSCAN = EtherscanLink[0][CHAIN_ID];
export const LAUNCHPADTYPE_DATA = LaunchpadTypeData;
export const CURRENCIES_DATA = CurrenciesData;
export const CURRENCIESMAP_DATA = CurrenciesMapData;
export const FEEOPTION_DATA = FeeOptionData;
export const LISTINGOPTION_DATA = ListingOptionData;
export const AFFILATEOPTION_DATA = AffilateOptionData;
export const WHITELIST_DATA = AffilateOptionData;
export const WHITELISTOPTION_DATA = WhitelistOptionData;
export const REMAININGTOKEN_DATA = RemainingTokenData;
export const ROUTER_DATA = RouterData;
export const ROUTERMAP_DATA = RouterMapData;
export const SAFELIQUIDITY_DATA = SafeLiquidityData;
export const NETWORK_DATA = NetworkData;
export const LOCKER_DATA = LockerData;
export const FACTORYMAP_DATA = FactoryMapData;


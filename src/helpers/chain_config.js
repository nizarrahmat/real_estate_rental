import ethIcon from "../../src/assets/icons/eth.png";
import goerliIcon from "../../src/assets/icons/goerli.png";
import { jsonRpcProvider } from "wagmi/providers/jsonRpc";

const Mainnet = {
	id: 1,
	name: "Ethereum Mainnet",
	network: "Ethereum Mainnet",
	iconUrl: ethIcon,
	iconBackground: "#000",
	nativeCurrency: {
		decimals: 18,
		name: "Ethereum Mainnet",
		symbol: "ETH",
	},
	rpcUrls: {
		default: "https://ethereum.blockpi.network/v1/rpc/public"
	},
	blockExplorers: {
		default: { name: "Ethereum Mainnet", url: "https://etherscan.io" },
		main: { name: "Ethereum Mainnet", url: "https://etherscan.io" },
	},
	testnet: false,
	param: 'eth',
};

const Goerli = {
	id: 5,
	name: "Goerli test network",
	network: "Goerli test network",
	iconUrl: goerliIcon,
	iconBackground: "#000",
	nativeCurrency: {
		decimals: 18,
		name: "Goerli test network",
		symbol: "ETH",
	},
	rpcUrls: {
		default: "https://goerli.blockpi.network/v1/rpc/public"
	},
	blockExplorers: {
		default: { name: "Goerli test network", url: "https://goerli.etherscan.io" },
		main: { name: "Goerli test network", url: "https://goerli.etherscan.io" },
	},
	testnet: true,
	param: 'goerli',
};

export const networkChain = {
	1 : Mainnet
	,5 : Goerli
}

export const networkName = [
	Mainnet,
	Goerli
];
export const networkRpc = [
	jsonRpcProvider({ rpc: (chain) => ({ http: chain.rpcUrls.default}) })
];


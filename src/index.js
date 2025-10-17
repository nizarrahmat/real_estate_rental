import React, { FC, ReactNode, useMemo } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import reportWebVitals from "./reportWebVitals";

import {
  ConnectionProvider,
  WalletProvider
} from "@solana/wallet-adapter-react";
import { WalletAdapterNetwork } from "@solana/wallet-adapter-base";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { clusterApiUrl } from "@solana/web3.js";
import "@solana/wallet-adapter-react-ui/styles.css";
import "./all.min.css";
import "./style.css";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiProvider, http } from 'wagmi'
import { mainnet, bsc } from 'wagmi/chains'
import { RainbowKitProvider } from '@rainbow-me/rainbowkit'
import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { connectorsForWallets } from '@rainbow-me/rainbowkit';
import { createConfig } from 'wagmi';
import { coinbaseWallet, metaMask } from 'wagmi/connectors';

import {
	rainbowWallet,
	metaMaskWallet,
	trustWallet,
	argentWallet,
	ledgerWallet,
	walletConnectWallet,
	phantomWallet,
} from "@rainbow-me/rainbowkit/wallets";

import "@rainbow-me/rainbowkit/styles.css";

const SolanaProvider: FC = ({ children }) => {
  // The network can be set to 'devnet', 'testnet', or 'mainnet-beta'
  const network = WalletAdapterNetwork.Mainnet;

  // You can also provide a custom RPC endpoint
  const endpoint = useMemo(() => clusterApiUrl(network), [network]);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

const projectId = '3b738956bf4f4b0bac77b9c60d318d16';
const appName = 'Real Estate Rental';

const connectors = connectorsForWallets(
  [{ groupName: 'Recommended', wallets: [metaMaskWallet, phantomWallet, rainbowWallet, argentWallet, trustWallet, walletConnectWallet] }],
  {
    projectId,
    appName,
  },
);

export const config2 = createConfig({
  connectors: [
    ...connectors,
    metaMask({
      dappMetadata: { name: appName },
    }),
    coinbaseWallet({
      appName,
    }),
  ],
  chains: [mainnet,bsc],
  transports: {
    [mainnet.id]: http(),
    [bsc.id]: http(),
  },
  multiInjectedProviderDiscovery: false,
  ssr: true,
});

const wagmiConfig = getDefaultConfig({
	appName: 'Real Estate Rental',
	projectId: 'aa989c3a305cb40d69cd62f379cd6507',
	chains: [mainnet,bsc],
	transports: {
		[mainnet.id]: http(),
		[bsc.id]: http(),
	}
})

const queryClient = new QueryClient()

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<WagmiProvider config={config2}>
       <QueryClientProvider client={queryClient}>
			<RainbowKitProvider>
				<SolanaProvider>
					<App />
				</SolanaProvider>
			</RainbowKitProvider>
       </QueryClientProvider>
	</WagmiProvider>
);

reportWebVitals();
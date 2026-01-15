import { OnchainKitProvider } from "@coinbase/onchainkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { baseSepolia } from "viem/chains";
import { createConfig, http, WagmiProvider } from "wagmi";
import { metaMask } from "wagmi/connectors";
import { BASE_SEPOLIA_RPC_URL } from "@/lib/config";
import App from "./App";
import "./index.css";

const rpcUrl = BASE_SEPOLIA_RPC_URL;

const wagmiConfig = createConfig({
  chains: [baseSepolia],
  connectors: [metaMask()],
  transports: {
    [baseSepolia.id]: http(rpcUrl),
  },
  multiInjectedProviderDiscovery: false,
});

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <OnchainKitProvider chain={baseSepolia} config={{ wallet: { display: "classic" } }}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </OnchainKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </StrictMode>
);

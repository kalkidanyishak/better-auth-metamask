"use client"
import { createConfig, http, WagmiProvider } from "wagmi";
import { mainnet } from "viem/chains";
import { injected } from "wagmi/connectors";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const config = createConfig({
        chains: [mainnet],
        transports: { [mainnet.id]: http() },
        connectors: [injected()],
});

const queryClient = new QueryClient();

export default function ProvidersComp({ children }: { children: React.ReactNode }) {
        return <WagmiProvider config={config}>
                <QueryClientProvider client={queryClient}>
                        {children}
                </QueryClientProvider>
        </WagmiProvider>
}
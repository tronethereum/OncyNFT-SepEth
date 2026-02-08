import { http, createConfig } from "wagmi";
import { sepolia } from "wagmi/chains";
import { injected, walletConnect } from "wagmi/connectors";

// Get WalletConnect project ID from environment
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || "";

// Build connectors with better MetaMask compatibility
const connectors = [
  injected({
    shimDisconnect: true,
    target: "metaMask",
  }),
];

// Only add WalletConnect if project ID is available
if (projectId) {
  connectors.push(
    walletConnect({
      projectId,
      showQrModal: true,
    }),
  );
}

export const config = createConfig({
  chains: [sepolia],
  connectors,
  transports: {
    [sepolia.id]: http("https://eth-sepolia.g.alchemy.com/v2/S1GhZjkPe21aDtz90LFXU"),
  },
});

console.log("✅ Wagmi initialized for Sepolia testnet");

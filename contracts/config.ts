/**
 * Smart Contract Configuration
 *
 * This file contains the contract addresses for different networks.
 * Update these addresses after deploying the TieredNFTDrop contract.
 *
 * Deployment Instructions:
 * 1. Set up environment variables in .env:
 *    - SEPOLIA_RPC_URL=your_rpc_url
 *    - DEPLOYER_PRIVATE_KEY=your_private_key
 *    - IPFS_BASE_URI=your_ipfs_uri (optional, has default)
 *
 * 2. Install dependencies:
 *    npm install
 *
 * 3. Deploy to Sepolia testnet:
 *    npm run contract:deploy
 *
 * 4. Copy the deployed address and update CONTRACT_ADDRESSES below
 */

// Contract addresses per network
// Update these after deployment
export const CONTRACT_ADDRESSES = {
  sepolia:
    import.meta.env.VITE_CONTRACT_ADDRESS_SEPOLIA ||
    "0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc",
  mainnet:
    import.meta.env.VITE_CONTRACT_ADDRESS_MAINNET ||
    "0x0000000000000000000000000000000000000000",
} as const;

export const CURRENT_CHAIN = "sepolia";

export const CONTRACT_ADDRESS = CONTRACT_ADDRESSES[CURRENT_CHAIN];

/**
 * Validates that a contract address is set
 */
export function validateContractAddress(): void {
  if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
    console.warn(
      "⚠️  Warning: Contract address is not set. Please deploy the contract and update CONTRACT_ADDRESSES in contracts/config.ts",
    );
  }
}

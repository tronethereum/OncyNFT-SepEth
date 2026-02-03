# Smart Contract Integration - README

## Overview

This project now includes a fully integrated Web3 smart contract for minting NFTs with tiered pricing. The contract uses the ERC1155 standard and supports 8 different tiers with varying prices and supply limits.

## Tier Pricing Structure

| Tier | Supply | Price (ETH) |
|------|--------|-------------|
| 1    | 5      | 0.08        |
| 2    | 10     | 0.07        |
| 3    | 15     | 0.06        |
| 4    | 20     | 0.05        |
| 5    | 30     | 0.04        |
| 6    | 40     | 0.03        |
| 7    | 80     | 0.02        |
| 8    | 100    | 0.01        |

**Total Supply**: 300 NFTs across all tiers

## Features

### Smart Contract (`contracts/TieredNFTDrop.sol`)
- ✅ ERC1155 multi-token standard
- ✅ 8 tiers with different prices and supplies
- ✅ Automatic supply tracking per tier
- ✅ Payment validation and refunds
- ✅ Owner controls (pause/unpause, withdraw)
- ✅ IPFS metadata integration

### Frontend Integration
- ✅ Wallet connection (MetaMask, WalletConnect, etc.)
- ✅ Real-time on-chain data fetching
- ✅ Dynamic pricing per tier
- ✅ Transaction status tracking
- ✅ Etherscan transaction links
- ✅ Sold out detection

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.local.example` to `.env.local` and fill in:
```env
VITE_CONTRACT_ADDRESS=YOUR_DEPLOYED_CONTRACT_ADDRESS
VITE_WALLETCONNECT_PROJECT_ID=YOUR_WALLETCONNECT_PROJECT_ID
```

Get a WalletConnect Project ID from: https://cloud.walletconnect.com/

### 3. Deploy the Smart Contract
Follow the instructions in `DEPLOYMENT.md` to deploy the contract to Sepolia testnet.

### 4. Update Contract Address
After deployment, update `contracts/config.ts` with your deployed contract address:
```typescript
export const CONTRACT_ADDRESSES = {
  sepolia: 'YOUR_DEPLOYED_ADDRESS',
};
```

### 5. Run the Application
```bash
npm run dev
```

## How to Use

1. **Connect Wallet**: Click the "Connect" button in the header
2. **Browse NFTs**: Scroll through the gallery to see all 8 tiers
3. **Select Tier**: Click "Mint" on any NFT card
4. **Choose Quantity**: Use +/- buttons to select quantity (max 10 per transaction)
5. **Confirm Transaction**: Click "Mint Now" and confirm in your wallet
6. **Track Progress**: Watch the transaction status in the modal
7. **View on Etherscan**: Click the transaction link to see details

## Tech Stack

- **Smart Contract**: Solidity 0.8.20, OpenZeppelin
- **Frontend**: React, TypeScript, Vite
- **Web3**: wagmi, viem
- **Wallet**: RainbowKit connectors
- **Network**: Sepolia Testnet

## Contract Functions

### Public Functions
- `mint(tierId, quantity)` - Mint NFTs from a specific tier
- `getTierInfo(tierId)` - Get tier details (supply, price, minted)
- `getAllTiers()` - Get all tiers information at once

### Owner Functions
- `pause()` - Pause all minting
- `unpause()` - Resume minting
- `withdraw()` - Withdraw contract balance
- `setBaseURI(newURI)` - Update metadata base URI

## File Structure

```
├── contracts/
│   ├── TieredNFTDrop.sol    # Main smart contract
│   ├── abi.ts               # Contract ABI for frontend
│   └── config.ts            # Contract addresses
├── hooks/
│   ├── useContract.ts       # Contract interaction hooks
│   └── usecollection.ts     # NFT collection data hook
├── components/
│   ├── Header.tsx           # With wallet connection
│   └── MintModal.tsx        # With real minting
├── wagmi.config.ts          # Web3 configuration
├── DEPLOYMENT.md            # Deployment guide
└── .env.local.example       # Environment template
```

## Troubleshooting

### "Please connect your wallet first"
- Click the "Connect" button in the header
- Make sure you're on Sepolia testnet

### "Insufficient payment"
- Ensure you have enough Sepolia ETH
- Get testnet ETH from: https://sepoliafaucet.com/

### "Exceeds max supply for this tier"
- This tier is sold out
- Try a different tier

### Contract not responding
- Verify the contract address in `contracts/config.ts`
- Check that the contract is deployed on Sepolia
- Make sure your wallet is on the correct network

## Next Steps

1. Deploy the contract to Sepolia (see `DEPLOYMENT.md`)
2. Update the contract address in `contracts/config.ts`
3. Get a WalletConnect Project ID
4. Test the minting flow
5. (Optional) Deploy to mainnet when ready

## Support

For issues or questions:
- Check `DEPLOYMENT.md` for deployment help
- Review the contract code in `contracts/TieredNFTDrop.sol`
- Verify transactions on Sepolia Etherscan

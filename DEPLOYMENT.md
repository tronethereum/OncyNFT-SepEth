# Smart Contract Deployment Guide

This guide will help you deploy the TieredNFTDrop smart contract to Sepolia testnet.

## Prerequisites

1. **Install Hardhat or Foundry**
   - Hardhat: `npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox`
   - Or Foundry: https://book.getfoundry.sh/getting-started/installation

2. **Get Sepolia ETH**
   - Use a faucet: https://sepoliafaucet.com/
   - Or: https://www.alchemy.com/faucets/ethereum-sepolia

3. **Get an RPC Provider**
   - Alchemy: https://www.alchemy.com/
   - Infura: https://www.infura.io/
   - Or use public RPC: https://rpc.sepolia.org

## Deployment Steps

### Option 1: Using Remix (Easiest)

1. Go to https://remix.ethereum.org/
2. Create a new file: `TieredNFTDrop.sol`
3. Copy the contract code from `contracts/TieredNFTDrop.sol`
4. Install OpenZeppelin contracts:
   - In Remix, go to "File Explorer" → "GitHub" → Import from GitHub
   - Import: `@openzeppelin/contracts@4.9.0`
5. Compile the contract (Solidity 0.8.20)
6. Deploy:
   - Switch to "Deploy & Run Transactions" tab
   - Select "Injected Provider - MetaMask"
   - Make sure MetaMask is on Sepolia network
   - Constructor parameter: Your IPFS base URI (e.g., `ipfs://bafybeiat4fkut65euu65ya6fkxudqi7wx5mdrqjovbhghvkybx3fnxdm2q`)
   - Click "Deploy"
7. Copy the deployed contract address

### Option 2: Using Hardhat

1. **Initialize Hardhat**
   ```bash
   npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
   npx hardhat init
   ```

2. **Install OpenZeppelin**
   ```bash
   npm install @openzeppelin/contracts
   ```

3. **Configure Hardhat** (`hardhat.config.js`):
   ```javascript
   require("@nomicfoundation/hardhat-toolbox");
   
   module.exports = {
     solidity: "0.8.20",
     networks: {
       sepolia: {
         url: "https://eth-sepolia.g.alchemy.com/v2/YOUR_API_KEY",
         accounts: ["YOUR_PRIVATE_KEY"]
       }
     }
   };
   ```

4. **Create deployment script** (`scripts/deploy.js`):
   ```javascript
   async function main() {
     const baseURI = "ipfs://bafybeiat4fkut65euu65ya6fkxudqi7wx5mdrqjovbhghvkybx3fnxdm2q";
     
     const TieredNFTDrop = await ethers.getContractFactory("TieredNFTDrop");
     const contract = await TieredNFTDrop.deploy(baseURI);
     
     await contract.deployed();
     
     console.log("TieredNFTDrop deployed to:", contract.address);
   }
   
   main().catch((error) => {
     console.error(error);
     process.exitCode = 1;
   });
   ```

5. **Deploy**
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

## After Deployment

1. **Update Contract Address**
   - Copy the deployed contract address
   - Update `contracts/config.ts`:
     ```typescript
     export const CONTRACT_ADDRESSES = {
       sepolia: 'YOUR_DEPLOYED_ADDRESS',
       // ...
     };
     ```

2. **Verify Contract (Optional)**
   ```bash
   npx hardhat verify --network sepolia YOUR_CONTRACT_ADDRESS "ipfs://YOUR_BASE_URI"
   ```

3. **Test the Contract**
   - Connect your wallet to the frontend
   - Try minting an NFT from each tier
   - Verify the transaction on Sepolia Etherscan

## Troubleshooting

- **"Insufficient funds"**: Get more Sepolia ETH from a faucet
- **"Contract not deployed"**: Check the contract address in `contracts/config.ts`
- **"Transaction failed"**: Check gas limits and ensure you have enough ETH for the tier price + gas

## Contract Functions

- `mint(tierId, quantity)`: Mint NFTs from a specific tier
- `getTierInfo(tierId)`: Get information about a tier
- `getAllTiers()`: Get all tiers at once
- `pause()`: Pause minting (owner only)
- `unpause()`: Unpause minting (owner only)
- `withdraw()`: Withdraw contract balance (owner only)

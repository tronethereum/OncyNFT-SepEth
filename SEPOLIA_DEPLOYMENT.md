# Sepolia Deployment Step-by-Step Guide

## Step 1: Get Your RPC URL (Free, 5 minutes)

1. Go to https://www.alchemy.com/
2. Click **"Create App"** or sign in if you have an account
3. Choose **Network: Ethereum**, **Chain: Sepolia**
4. Name it something like "NFT Drop Deploy"
5. Click **Create app**
6. Click **API Key** to reveal your key
7. Copy the full URL (starts with `https://eth-sepolia.g.alchemy.com/v2/...`)

## Step 2: Set Up Environment Variables

Edit the `.env` file in your project root and fill in:

```
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY_HERE
DEPLOYER_PRIVATE_KEY=your_private_key_here
```

**How to get your Private Key from MetaMask:**

1. Open MetaMask
2. Make sure you're on the Sepolia network
3. Click the account icon (top right) → "Account details"
4. Click "Show private key"
5. Enter your password and copy the key
6. Paste in `.env` file (NO 0x prefix)

**To get Sepolia ETH (free testnet tokens):**

- https://sepoliafaucet.com/ (easy, no sign-up)
- https://www.alchemy.com/faucets/ethereum-sepolia (1 per 24h)
- https://faucets.chain.link/sepolia (requires Link)

You need ~0.05-0.1 ETH for gas fees.

## Step 3: Install Dependencies

```bash
npm install
```

This installs Hardhat and all required tools for deployment.

## Step 4: Deploy the Contract

```bash
npm run contract:deploy
```

This will:

1. Compile the smart contract
2. Deploy it to Sepolia testnet
3. Verify tier configuration
4. Save deployment details to `deployments/sepolia-deployment.json`

## Step 5: Update Frontend Configuration

After deployment, you'll see the contract address in the terminal. Update your `.env` file:

```
VITE_CONTRACT_ADDRESS_SEPOLIA=0x[your_deployed_address]
```

Then restart the frontend:

```bash
npm run dev
```

## Step 6: Test on Frontend

1. Open http://localhost:5173
2. Connect your MetaMask wallet (Sepolia network)
3. Click on any NFT to open the mint modal
4. Mint a test NFT!

---

## Troubleshooting

### Error: "insufficient funds for gas"

→ Your wallet doesn't have enough Sepolia ETH. Get some from the faucets above.

### Error: "invalid private key"

→ Private key should be WITHOUT the 0x prefix. Example:

- ❌ WRONG: `0xabc123...`
- ✅ CORRECT: `abc123...`

### Error: "VITE_WALLETCONNECT_PROJECT_ID is not set"

→ This is optional. You can skip it for now (MetaMask will still work).
To set it up:

1. Go to https://cloud.walletconnect.com/
2. Create a project
3. Copy the Project ID

### Contract address is 0x000...

→ Deployment failed. Check RPC URL and private key are correct in `.env`

---

## After Successful Deployment

The contract is ready to use! Your frontend will:

- Connect to MetaMask
- Read NFT tier info from the contract
- Enable users to mint NFTs
- Track minted quantities per tier

Enjoy your NFT drop! 🎨

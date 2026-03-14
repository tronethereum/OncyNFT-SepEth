# NFT Drop - Integration & Testing Guide

## ✅ What's Been Set Up

### Smart Contract

- **Deployed to:** Ethereum Sepolia Testnet
- **Contract Address:** `0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc`
- **Network ID:** 11155111
- **8 Tiers** configured with progressive pricing (0.08 ETH → 0.01 ETH)

### Frontend Integration

- ✅ Wagmi + Viem configured for wallet interaction
- ✅ Contract ABI integrated
- ✅ Mint hooks ready
- ✅ Wallet connection button
- ✅ Sepolia network detection

---

## 🧪 Testing Checklist

### 1. Wallet Connection

- [ ] Open http://localhost:3000 givn that 
- [ ] Click "Connect" button in header
- [ ] Select MetaMask (or any injected provider)
- [ ] Approve connection in MetaMask
- [ ] Verify wallet address shows in header

### 2. Network Verification

- [ ] Confirm MetaMask is set to **Sepolia network**
- [ ] Header should NOT show "Wrong Network" warning
- [ ] If wrong network, MetaMask will auto-switch (or show error)

### 3. View NFT Collection

- [ ] Scroll to "The Gallery" section
- [ ] View all 8 artifacts (Tier 1-8)
- [ ] Check prices match contract (0.08 → 0.01 ETH)
- [ ] Check minted/supply counts load from contract

### 4. Mint an NFT

- [ ] Click on any artifact
- [ ] Modal opens with pricing info
- [ ] Adjust quantity (1-10)
- [ ] Click "Mint Now"
- [ ] Confirm transaction in MetaMask
- [ ] Wait for confirmation
- [ ] Transaction hash displayed with Etherscan link
- [ ] Modal closes after ~3 seconds
- [ ] NFT appears in wallet (may take a few seconds)

### 5. Verify on Sepolia

- [ ] Go to [sepolia.etherscan.io](https://sepolia.etherscan.io)
- [ ] Paste contract address: `0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc`
- [ ] Check "Write" tab to see mint function
- [ ] View recent mints in "Internal Txns"

### 6. Verify in MetaMask

- [ ] Open MetaMask
- [ ] Activity tab should show your mint transactions
- [ ] Collectibles tab might show your NFTs (depends on MetaMask sync)

---

## 🔧 Troubleshooting

### "Connect Wallet" button not responding

- Refresh the page
- Check browser console (F12 → Console tab)
- Clear browser cache: DevTools → Application → Storage → Clear Site Data

### "Wrong Network" appears

- Click the network selector in MetaMask (top of the popup)
- Select "Sepolia" network
- If not visible, add it manually: Settings → Networks → Add Network
  - Name: Sepolia
  - RPC URL: https://eth-sepolia.g.alchemy.com/v2/S1GhZjkPe21aDtz90LFXU
  - Chain ID: 11155111
  - Currency: ETH

### Mint button shows "Confirm in Wallet..." but nothing happens

- Check MetaMask popup (might be hidden behind other windows)
- Check browser console for errors
- Try refreshing and try again

### "Sold Out" message on some tiers

- Tiers have limited supply
- Check on Etherscan: [Contract](https://sepolia.etherscan.io/address/0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc)
- Current minted counts show on each NFT card

### Contract address shows `0x000...`

- Update `.env` file with correct address
- Restart dev server: `npm run dev`

---

## 📊 Contract Functions

The deployed contract supports:

```solidity
// Check tier info
function tiers(uint256 tierId) public view returns (Tier)

// Mint NFTs (requires payment)
function mint(uint256 tierId, uint256 quantity) public payable

// Get tier info (public read)
function getTierInfo(uint256 tierId) public view returns (...)

// Get all tiers info
function getAllTiers() public view returns (...)
```

---

## 🎯 Next Steps

1. **Earn Sepolia ETH** for testing:

   - https://sepoliafaucet.com/
   - https://www.alchemy.com/faucets/ethereum-sepolia

2. **Deploy to Mainnet** (when ready):

   ```bash
   npm run contract:deploy:mainnet
   ```

   Update config with mainnet contract address

3. **Verify Contract** on Etherscan (optional):

   ```bash
   npm run contract:verify -- 0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc "ipfs://..."
   ```

4. **Monitor in Real-time:**
   - Contract: https://sepolia.etherscan.io/address/0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc
   - Your wallet: https://sepolia.etherscan.io/address/YOUR_ADDRESS

---

## 📝 Key Files

- **Contract:** `contracts/TieredNFTDrop.sol`
- **Config:** `contracts/config.ts` (contract address)
- **Hooks:** `hooks/useContract.ts` (mint functions)
- **UI:** `components/MintModal.tsx` (mint interface)
- **Wallet:** `components/Header.tsx` (wallet connection)

---

**Everything is ready to test!** 🚀

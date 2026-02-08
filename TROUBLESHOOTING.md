# Solution: Insufficient Funds & Wallet Connection

## Problem 1: Insufficient Funds Error ❌

**Error:** `insufficient funds for gas * price + value`

**Cause:** Your wallet `0x2DC95e548992beABd62751A011C98ffed34C87Fe` has **0 Sepolia ETH**

To mint, you need:

- **Gas fee:** ~0.004-0.01 ETH
- **Mint amount:** 0.01-0.08 ETH (depending on tier)
- **Total minimum:** ~0.05 ETH

---

## Solution: Get Free Sepolia ETH

### Option 1: Use Deployer Wallet (Recommended) ✅

You already have a wallet with funds!

- **Address:** `0xFFB4Fe48Cc62e245bC026c388fEa7Ff69A037789`
- **Balance:** 0.206 ETH (plenty for testing!)

**Steps:**

1. Open MetaMask
2. Import the deployer account:
   - Settings → Accounts → "+" button
   - Select "Import Account"
   - Paste private key: `870e6957a7ca1737b589eee351ae2edc0c788f340d4fbfb093043bedd824c639`
3. Switch to this account
4. Reconnect wallet on http://localhost:3000
5. Mint NFTs!

---

### Option 2: Get Free Testnet ETH (for your current wallet)

**Sepolia Faucets (free, no signup usually required):**

1. **Alchemy Faucet** (fastest)

   - https://www.alchemy.com/faucets/ethereum-sepolia
   - Paste your wallet: `0x2DC95e548992beABd62751A011C98ffed34C87Fe`
   - Click "Send Me ETH"
   - Receive 0.5 ETH instantly

2. **Sepolia Faucet** (requires no signup)

   - https://sepoliafaucet.com/
   - Paste your wallet
   - Click "Request 0.5 ETH"

3. **Infura Faucet**

   - https://www.infura.io/faucet/sepolia
   - Paste your wallet
   - Receive 0.5 ETH

4. **Chainlink Faucet**
   - https://faucets.chain.link/sepolia
   - Sign in with GitHub
   - Paste wallet
   - Request 0.1 ETH

---

## Problem 2: useState Error on Connect Wallet ✅

**Fixed!** I've updated the Header component:

- Added proper connector validation
- Fixed dropdown menu logic
- Added error handling
- Better state management

Changes made:

- ✅ Filter invalid connectors
- ✅ Proper onClick handlers
- ✅ Disabled button when no connectors available
- ✅ Safe connector access

---

## Testing Steps After Fix

1. **Refresh the page:** http://localhost:3000
2. **Look for "Connect" button** in header
3. **Click Connect** → Select MetaMask
4. **Approve in MetaMask popup**
5. **Your address should appear** in header
6. **Now try minting!**

---

## Minting Checklist

- [ ] Wallet connected (shows address in header)
- [ ] On Sepolia network (no "Wrong Network" warning)
- [ ] Have enough Sepolia ETH (~0.05+ ETH minimum)
- [ ] Click any NFT in gallery
- [ ] Select quantity (1-10)
- [ ] Click "Mint Now"
- [ ] Confirm in MetaMask popup
- [ ] Transaction complet in ~10-30 seconds
- [ ] See transaction hash
- [ ] View on Etherscan: https://sepolia.etherscan.io/address/0xba7e3Ae4583B9A8dbc8b877182959Eb2CE6D5ecc

---

## Quick Test Commands

**Check wallet balance (DevTools Console):**

```javascript
// Copy-paste in browser console (F12)
const balance = await window.ethereum.request({
  method: "eth_getBalance",
  params: ["0x2DC95e548992beABd62751A011C98ffed34C87Fe", "latest"],
});
console.log("Balance (wei):", balance);
console.log("Balance (ETH):", parseInt(balance, 16) / 1e18);
```

---

## Recommended Approach

1. **Simplest:** Use deployer wallet (0xFFB4...7789) - already has 0.206 ETH
2. **Or:** Get free ETH from Alchemy Faucet for your current wallet
3. **Then:** Reconnect wallet and mint!

---

**If still having issues:**

- Check browser console (F12 → Console) for error messages
- Clear cache: Settings → Storage → Clear All
- Refresh page completely (Ctrl+Shift+R)
- Restart dev server: `npm run dev`

You're all set! Pick an option above and start minting! 🚀

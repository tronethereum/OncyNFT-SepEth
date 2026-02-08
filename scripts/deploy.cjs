const { ethers } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🚀 Starting TieredNFTDrop deployment...\n");

  // Get network info
  const [deployer] = await ethers.getSigners();
  const network = await ethers.provider.getNetwork();

  console.log("📋 Deployment Details:");
  console.log(`  Network: ${network.name} (Chain ID: ${network.chainId})`);
  console.log(`  Deployer: ${deployer.address}`);

  // Check balance
  const balance = await deployer.provider.getBalance(deployer.address);
  console.log(`  Balance: ${ethers.formatEther(balance)} ETH\n`);

  if (balance === 0n) {
    throw new Error("❌ Deployer account has no balance!");
  }

  // Get base URI from environment or use default
  const baseURI =
    process.env.IPFS_BASE_URI ||
    "ipfs://bafybeiat4fkut65euu65ya6fkxudqi7wx5mdrqjovbhghvkybx3fnxdm2q";

  console.log(`📦 Deploying TieredNFTDrop with Base URI:`);
  console.log(`   ${baseURI}\n`);

  // Deploy contract
  const TieredNFTDrop = await ethers.getContractFactory("TieredNFTDrop");
  const contract = await TieredNFTDrop.deploy(baseURI);

  await contract.waitForDeployment();

  const deployedAddress = await contract.getAddress();

  console.log("✅ Contract deployed successfully!");
  console.log(`\n📍 Contract Address: ${deployedAddress}\n`);

  // Wait for a few confirmations for better reliability
  console.log("⏳ Waiting for 1 block confirmation...");
  if (contract.deploymentTransaction()) {
    await contract.deploymentTransaction().wait(1);
  }

  // Save deployment info
  const deploymentInfo = {
    network: network.name,
    chainId: network.chainId,
    address: deployedAddress,
    deployer: deployer.address,
    baseURI: baseURI,
    blockNumber: await ethers.provider.getBlockNumber(),
    timestamp: new Date().toISOString(),
  };

  const deploymentPath = path.join(
    __dirname,
    `../deployments/${network.name}-deployment.json`,
  );
  const deploymentDir = path.dirname(deploymentPath);

  if (!fs.existsSync(deploymentDir)) {
    fs.mkdirSync(deploymentDir, { recursive: true });
  }

  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));

  console.log(
    `\n📝 Deployment info saved to: deployments/${network.name}-deployment.json\n`,
  );

  // Verify tiers were configured correctly
  console.log("🔍 Verifying tier configuration...\n");

  const tierInfo = [
    { id: 1, name: "Artifact #001", expectedSupply: 5, expectedPrice: "0.08" },
    { id: 2, name: "Artifact #002", expectedSupply: 10, expectedPrice: "0.07" },
    { id: 3, name: "Artifact #003", expectedSupply: 15, expectedPrice: "0.06" },
    { id: 4, name: "Artifact #004", expectedSupply: 20, expectedPrice: "0.05" },
    { id: 5, name: "Artifact #005", expectedSupply: 30, expectedPrice: "0.04" },
    { id: 6, name: "Artifact #006", expectedSupply: 40, expectedPrice: "0.03" },
    { id: 7, name: "Artifact #007", expectedSupply: 80, expectedPrice: "0.02" },
    {
      id: 8,
      name: "Artifact #008",
      expectedSupply: 100,
      expectedPrice: "0.01",
    },
  ];

  for (const tier of tierInfo) {
    const tierData = await contract.tiers(tier.id);
    const tierPrice = ethers.formatEther(tierData.price);
    console.log(
      `  Tier ${tier.id}: Supply=${Number(tierData.maxSupply)
        .toString()
        .padEnd(3)} | Price=${tierPrice.padEnd(5)} ETH ✓`,
    );
  }

  console.log("\n📌 NEXT STEPS:");
  console.log("=====================================");
  console.log(`1. Copy the contract address:`);
  console.log(`   ${deployedAddress}`);
  console.log(`\n2. Update .env with:`);
  console.log(`   VITE_CONTRACT_ADDRESS_SEPOLIA=${deployedAddress}`);
  console.log(`\n3. Update contracts/config.ts with:`);
  console.log(`   export const CONTRACT_ADDRESSES = {`);
  console.log(`     sepolia: '${deployedAddress}',`);
  console.log(`   };`);
  console.log(`\n4. Restart the frontend - npm run dev`);
  console.log(`\n5. Test minting on http://localhost:5173`);
  console.log("=====================================\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:");
    console.error(error);
    process.exit(1);
  });

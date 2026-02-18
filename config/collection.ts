// Tier configuration matching the smart contract
// Using new URL() for Vite to properly resolve asset paths during build
const NFT1 = new URL('../assets/NFT1.avif', import.meta.url).href;
const NFT2 = new URL('../assets/NFT2.avif', import.meta.url).href;
const NFT3 = new URL('../assets/NFT3.avif', import.meta.url).href;
const NFT4 = new URL('../assets/NFT4.avif', import.meta.url).href;
const NFT5 = new URL('../assets/NFT5.avif', import.meta.url).href;
const NFT6 = new URL('../assets/NFT6.avif', import.meta.url).href;
const NFT7 = new URL('../assets/NFT7.avif', import.meta.url).href;
const NFT8 = new URL('../assets/NFT8.avif', import.meta.url).href;

export const COLLECTION = [
  {
    tokenId: 1,
    name: "Artifact #001",
    image: NFT1,
    maxSupply: 5,
    price: "0.08", // ETH
  },
  {
    tokenId: 2,
    name: "Artifact #002",
    image: NFT2,
    maxSupply: 10,
    price: "0.07",
  },
  {
    tokenId: 3,
    name: "Artifact #003",
    image: NFT3,
    maxSupply: 15,
    price: "0.06",
  },
  {
    tokenId: 4,
    name: "Artifact #004",
    image: NFT4,
    maxSupply: 20,
    price: "0.05",
  },
  {
    tokenId: 5,
    name: "Artifact #005",
    image: NFT5,
    maxSupply: 30,
    price: "0.04",
  },
  {
    tokenId: 6,
    name: "Artifact #006",
    image: NFT6,
    maxSupply: 40,
    price: "0.03",
  },
  {
    tokenId: 7,
    name: "Artifact #007",
    image: NFT7,
    maxSupply: 80,
    price: "0.02",
  },
  {
    tokenId: 8,
    name: "Artifact #008",
    image: NFT8,
    maxSupply: 100,
    price: "0.01",
  },
];

// Contract addresses per network
export const CONTRACT_ADDRESSES = {
  sepolia: '0x0000000000000000000000000000000000000000', // Replace with deployed address
  mainnet: '0x0000000000000000000000000000000000000000', // Replace with deployed address
} as const;

export const CURRENT_CHAIN = 'sepolia';

export const CONTRACT_ADDRESS = CONTRACT_ADDRESSES[CURRENT_CHAIN];

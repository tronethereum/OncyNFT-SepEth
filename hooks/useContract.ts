import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { TIERED_NFT_ABI } from '../contracts/abi';
import { CONTRACT_ADDRESS } from '../contracts/config';

/**
 * Hook to read tier information from the contract
 */
export function useTierInfo(tierId: number) {
  const { data, isLoading, error } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: TIERED_NFT_ABI,
    functionName: 'getTierInfo',
    args: [BigInt(tierId)],
  });

  if (!data) {
    return {
      maxSupply: 0,
      price: '0',
      minted: 0,
      available: 0,
      isLoading,
      error,
    };
  }

  const [maxSupply, price, minted, available] = data;

  return {
    maxSupply: Number(maxSupply),
    price: price.toString(),
    minted: Number(minted),
    available: Number(available),
    isLoading,
    error,
  };
}

/**
 * Hook to read all tiers information at once
 */
export function useAllTiers() {
  const { data, isLoading, error } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: TIERED_NFT_ABI,
    functionName: 'getAllTiers',
  });

  if (!data) {
    return {
      tiers: [],
      isLoading,
      error,
    };
  }

  const [maxSupplies, prices, mintedCounts] = data;

  const tiers = maxSupplies.map((_, index) => ({
    tierId: index + 1,
    maxSupply: Number(maxSupplies[index]),
    price: prices[index].toString(),
    minted: Number(mintedCounts[index]),
    available: Number(maxSupplies[index]) - Number(mintedCounts[index]),
  }));

  return {
    tiers,
    isLoading,
    error,
  };
}

/**
 * Hook to mint NFTs
 */
export function useMintNFT() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const mint = (tierId: number, quantity: number, pricePerToken: string) => {
    const totalPrice = parseEther((parseFloat(pricePerToken) * quantity).toString());

    writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: TIERED_NFT_ABI,
      functionName: 'mint',
      args: [BigInt(tierId), BigInt(quantity)],
      value: totalPrice,
    });
  };

  return {
    mint,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

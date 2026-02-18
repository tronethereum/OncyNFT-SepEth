import { useEffect, useState } from "react";
import { COLLECTION } from "../config/collection";
import { useAllTiers } from "./useContract";

export const useCollection = () => {
  const [nfts, setNfts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { tiers, isLoading: tiersLoading } = useAllTiers();

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        
        const results = COLLECTION.map(({ tokenId, name, image, maxSupply, price }) => {
          // Get on-chain data from contract
          const tierData = tiers.find((t) => t.tierId === tokenId);
          const minted = tierData?.minted ?? 0;
          const totalSupply = tierData?.maxSupply ?? maxSupply ?? 1;

          return {
            id: tokenId,
            name: name,
            image: image, // Use local asset directly
            price: price ?? "0.05",
            supply: {
              minted: minted,
              total: totalSupply,
            },
            status: minted >= totalSupply ? "sold_out" : "live",
          };
        });

        setNfts(results);
        setError(null);
      } catch (err) {
        console.error("Failed to load collection:", err);
        setError(err instanceof Error ? err.message : "Failed to load NFTs");
        // Still show collection with local images
        setNfts(
          COLLECTION.map(({ tokenId, name, image, maxSupply, price }) => {
            const tierData = tiers.find((t) => t.tierId === tokenId);
            const minted = tierData?.minted ?? 0;
            const totalSupply = tierData?.maxSupply ?? maxSupply ?? 1;
            
            return {
              id: tokenId,
              name: name,
              image: image,
              price: price ?? "0.05",
              supply: {
                minted: minted,
                total: totalSupply,
              },
              status: minted >= totalSupply ? "sold_out" : "live",
            };
          })
        );
      } finally {
        setIsLoading(false);
      }
    };

    if (!tiersLoading) {
      load();
    }
  }, [tiers, tiersLoading]);

  return nfts;
};


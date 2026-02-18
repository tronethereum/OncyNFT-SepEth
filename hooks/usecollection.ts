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
        
        const results = await Promise.all(
          COLLECTION.map(async ({ tokenId, name, maxSupply, price }) => {
            try {
              // Fetch metadata from IPFS with timeout
              const controller = new AbortController();
              const timeoutId = setTimeout(() => controller.abort(), 5000);
              
              const res = await fetch(
                `https://cyan-late-ptarmigan-280.mypinata.cloud/ipfs/bafybeiat4fkut65euu65ya6fkxudqi7wx5mdrqjovbhghvkybx3fnxdm2q/${tokenId}.json`,
                { signal: controller.signal }
              );
              
              clearTimeout(timeoutId);

              let meta = { name, image: "" };
              
              if (res.ok) {
                try {
                  meta = await res.json();
                } catch {
                  console.warn(`Failed to parse JSON for token ${tokenId}`);
                }
              } else {
                console.warn(`Failed to fetch metadata for token ${tokenId}:`, res.status);
              }

              // Get on-chain data if contract is deployed
              const tierData = tiers.find((t) => t.tierId === tokenId);
              const minted = tierData?.minted ?? 0;
              const totalSupply = tierData?.maxSupply ?? maxSupply ?? 1;

              // Default image if fetch failed
              const imageUrl = meta.image
                ? meta.image.startsWith("ipfs://")
                  ? meta.image.replace(
                      "ipfs://",
                      "https://cyan-late-ptarmigan-280.mypinata.cloud/ipfs/",
                    )
                  : meta.image
                : `https://via.placeholder.com/400x400?text=Artifact+%23${String(tokenId).padStart(3, "0")}`;

              return {
                id: tokenId,
                name: meta.name ?? name,
                image: imageUrl,
                price: price ?? "0.05",
                supply: {
                  minted: minted,
                  total: totalSupply,
                },
                status: minted >= totalSupply ? "sold_out" : "live",
              };
            } catch (err) {
              console.error(`Error loading token ${tokenId}:`, err);
              
              // Return fallback data even if fetch fails
              const tierData = tiers.find((t) => t.tierId === tokenId);
              const minted = tierData?.minted ?? 0;
              const totalSupply = tierData?.maxSupply ?? maxSupply ?? 1;
              
              return {
                id: tokenId,
                name: name,
                image: `https://via.placeholder.com/400x400?text=Artifact+%23${String(tokenId).padStart(3, "0")}`,
                price: price ?? "0.05",
                supply: {
                  minted: minted,
                  total: totalSupply,
                },
                status: minted >= totalSupply ? "sold_out" : "live",
              };
            }
          }),
        );

        setNfts(results);
        setError(null);
      } catch (err) {
        console.error("Failed to load collection:", err);
        setError(err instanceof Error ? err.message : "Failed to load NFTs");
        // Still show collection with fallback data
        setNfts(
          COLLECTION.map(({ tokenId, name, maxSupply, price }) => {
            const tierData = tiers.find((t) => t.tierId === tokenId);
            const minted = tierData?.minted ?? 0;
            const totalSupply = tierData?.maxSupply ?? maxSupply ?? 1;
            
            return {
              id: tokenId,
              name: name,
              image: `https://via.placeholder.com/400x400?text=Artifact+%23${String(tokenId).padStart(3, "0")}`,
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


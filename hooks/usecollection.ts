import { useEffect, useState } from "react";
import { COLLECTION } from "../config/collection";
import { useAllTiers } from "./useContract";
import { CONTRACT_ADDRESS } from "../contracts/config";

export const useCollection = () => {
  const [nfts, setNfts] = useState<any[]>([]);
  const { tiers, isLoading: tiersLoading } = useAllTiers();

  useEffect(() => {
    const load = async () => {
      try {
        const results = await Promise.all(
          COLLECTION.map(async ({ tokenId, name, maxSupply, price }) => {
            const res = await fetch(
              `https://cyan-late-ptarmigan-280.mypinata.cloud/ipfs/bafybeiat4fkut65euu65ya6fkxudqi7wx5mdrqjovbhghvkybx3fnxdm2q/${tokenId}.json`,
            );

            const meta = await res.json();

            // Get on-chain data if contract is deployed
            const tierData = tiers.find(t => t.tierId === tokenId);
            const minted = tierData?.minted ?? 0;
            const totalSupply = tierData?.maxSupply ?? maxSupply ?? 1;

            return {
              id: tokenId,
              name: meta.name ?? name,
              image: meta.image.replace(
                "ipfs://",
                "https://cyan-late-ptarmigan-280.mypinata.cloud/ipfs/",
              ),
              price: price ?? "0.05", // Use price from config
              supply: {
                minted: minted,
                total: totalSupply,
              },
              status: minted >= totalSupply ? "sold_out" : "live",
            };
          }),
        );

        setNfts(results);
      } catch (err) {
        console.error("Failed to load collection", err);
      }
    };

    load();
  }, [tiers]);

  return nfts;
};


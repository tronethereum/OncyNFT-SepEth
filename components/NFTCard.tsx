import React from "react";
import { NFT } from "../types";

interface NFTCardProps {
  nft: NFT;
  onMint: (nft: NFT) => void;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft, onMint }) => {
  return (
    <div className="group relative flex flex-col space-y-4">
      <div className="aspect-square relative overflow-hidden bg-foreground/5">
        <img
          src={nft.image}
          alt={nft.name}
          loading="lazy"
          className="
            w-full h-full object-cover
            
            group-hover:grayscale-0
            transition-all duration-500
            transform group-hover:scale-105
          "
        />

        {/* Status badge */}
        <div className="absolute top-4 right-4">
          {nft.status === "live" && (
            <span className="flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
            </span>
          )}
        </div>
      </div>

      <div className="flex justify-between items-end border-b border-foreground/10 pb-4">
        <div>
          <h3 className="text-lg font-bold uppercase tracking-tight">
            {nft.name}
          </h3>
          <p className="text-sm font-mono text-foreground/50 mt-1">
            {nft.supply.minted} / {nft.supply.total}
          </p>
        </div>

        <button
          onClick={() => onMint(nft)}
          className="px-6 py-2 bg-foreground text-background text-sm font-bold uppercase tracking-widest hover:bg-foreground/80 transition-colors"
        >
          Mint
        </button>
      </div>
    </div>
  );
};

export default NFTCard;

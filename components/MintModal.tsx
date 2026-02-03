import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, ExternalLink } from 'lucide-react';
import { NFT } from '../types';
import { useMintNFT } from '../hooks/useContract';
import { useAccount } from 'wagmi';

interface MintModalProps {
  isOpen: boolean;
  onClose: () => void;
  nft: NFT;
}

const MintModal: React.FC<MintModalProps> = ({ isOpen, onClose, nft }) => {
  const [quantity, setQuantity] = useState(1);
  const { address, isConnected } = useAccount();
  const { mint, hash, isPending, isConfirming, isSuccess, error } = useMintNFT();

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setQuantity(1);
    }
  }, [isOpen]);

  // Auto-close on success after delay
  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, onClose]);

  if (!isOpen || !nft) return null;

  const handleMint = () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    mint(Number(nft.id), quantity, nft.price);
  };

  const increment = () => setQuantity(q => Math.min(q + 1, 10)); // Max 10 per transaction
  const decrement = () => setQuantity(q => Math.max(q - 1, 1));

  const totalPrice = (parseFloat(nft.price) * quantity).toFixed(3);
  const available = nft.supply.total - nft.supply.minted;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-background border border-foreground/10 shadow-2xl overflow-hidden scale-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-foreground/10">
          <h2 className="text-xl font-bold uppercase tracking-tight">Mint Token</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-foreground/5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          <div className="flex items-start gap-4">
            <img 
              src={nft.image} 
              alt={nft.name} 
              className="w-24 h-24 object-cover border border-foreground/10"
            />
            <div>
              <h3 className="font-bold text-lg">{nft.name}</h3>
              <p className="text-foreground/60 text-sm mt-1">{nft.price} ETH</p>
              <div className="mt-2 text-xs font-mono uppercase bg-foreground/5 px-2 py-1 inline-block">
                {nft.supply.minted} / {nft.supply.total} Minted
              </div>
              {available <= 5 && available > 0 && (
                <div className="mt-1 text-xs text-orange-500 font-medium">
                  Only {available} left!
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Quantity</span>
              <div className="flex items-center gap-4 border border-foreground/10 p-1">
                <button 
                  onClick={decrement}
                  className="p-2 hover:bg-foreground/5 disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center font-mono">{quantity}</span>
                <button 
                  onClick={increment}
                  className="p-2 hover:bg-foreground/5 disabled:opacity-50"
                  disabled={quantity >= Math.min(10, available)}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm pt-4 border-t border-foreground/10">
              <span className="text-foreground/60">Total</span>
              <span className="font-bold font-mono">{totalPrice} ETH</span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded text-sm text-red-500">
              {error.message || 'Transaction failed. Please try again.'}
            </div>
          )}

          {/* Transaction Hash */}
          {hash && (
            <div className="p-3 bg-foreground/5 rounded text-xs font-mono break-all">
              <div className="flex items-center justify-between mb-1">
                <span className="text-foreground/60">Transaction:</span>
                <a
                  href={`https://sepolia.etherscan.io/tx/${hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-blue-500 hover:underline"
                >
                  View <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="text-foreground/80">{hash}</div>
            </div>
          )}

          {/* Mint Button */}
          <button
            onClick={handleMint}
            disabled={isPending || isConfirming || isSuccess || !isConnected || available === 0}
            className={`w-full py-4 text-background font-bold uppercase tracking-widest transition-all
              ${isSuccess ? 'bg-green-500' : 'bg-foreground hover:opacity-90'}
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
          >
            {!isConnected ? 'Connect Wallet First' :
             available === 0 ? 'Sold Out' :
             isPending ? 'Confirm in Wallet...' :
             isConfirming ? 'Minting...' :
             isSuccess ? '✓ Minted!' :
             'Mint Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MintModal;

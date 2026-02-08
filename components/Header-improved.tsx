import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun, Wallet, AlertCircle } from "lucide-react";
import clsx from "clsx";
import { useAccount, useConnect, useDisconnect } from "wagmi";
import { useDirectWallet } from "../hooks/useDirectWallet";

const WalletButton: React.FC = () => {
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const directWallet = useDirectWallet();
  const [isOpen, setIsOpen] = useState(false);
  const [preferDirect, setPreferDirect] = useState(false);

  // Sepolia chain ID is 11155111
  const isWrongNetwork = isConnected && chainId !== 11155111;
  const directWrongNetwork =
    directWallet.isConnected && !directWallet.isCorrectNetwork;

  // Determine which wallet state to use
  const activeAddress = preferDirect ? directWallet.address : address;
  const activeConnected = preferDirect ? directWallet.isConnected : isConnected;
  const activeError = preferDirect ? directWallet.error : null;

  const handleConnect = (connectorIndex?: number) => {
    if (preferDirect || !connectors[0]) {
      // Use direct wallet connection
      directWallet.connect();
    } else {
      // Use wagmi connector
      const connector = connectors[connectorIndex || 0];
      if (connector) {
        connect({ connector });
      }
    }
    setIsOpen(false);
  };

  const handleDisconnect = () => {
    if (preferDirect) {
      directWallet.disconnect();
    } else {
      disconnect();
    }
  };

  if (activeConnected && activeAddress) {
    return (
      <div className="flex items-center gap-2">
        {(isWrongNetwork || directWrongNetwork) && (
          <div className="text-xs font-medium text-orange-500 hidden sm:flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Wrong Network
          </div>
        )}
        <button
          onClick={handleDisconnect}
          className="text-xs font-bold uppercase tracking-widest border border-foreground px-5 py-2 hover:bg-foreground hover:text-background transition-colors hidden sm:block"
        >
          {activeAddress.slice(0, 6)}...{activeAddress.slice(-4)}
        </button>
      </div>
    );
  }

  // Filter out invalid connectors
  const validConnectors = connectors.filter((c) => c && c.uid);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending || (validConnectors.length === 0 && !preferDirect)}
        className="text-xs font-bold uppercase tracking-widest border border-foreground px-5 py-2 hover:bg-foreground hover:text-background transition-colors hidden sm:flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Wallet className="w-3 h-3" />
        Connect
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 bg-background border border-foreground/20 rounded shadow-lg z-50 min-w-[160px]">
          {/* Direct Connection (More Reliable) */}
          <button
            onClick={() => {
              setPreferDirect(true);
              handleConnect();
            }}
            disabled={isPending}
            className="w-full px-4 py-3 text-left text-xs font-medium hover:bg-green-500/10 disabled:opacity-50 border-b border-foreground/10 transition-colors flex items-center justify-between"
          >
            <span>MetaMask (Direct)</span>
            <span className="text-green-500 text-xs">✓</span>
          </button>

          {/* Wagmi Connectors */}
          {validConnectors.map((connector, index) => (
            <button
              key={connector.uid}
              onClick={() => {
                setPreferDirect(false);
                handleConnect(index);
              }}
              disabled={isPending}
              className="w-full px-4 py-3 text-left text-xs font-medium hover:bg-foreground/10 disabled:opacity-50 border-b border-foreground/10 last:border-b-0 transition-colors"
            >
              {connector.name}
            </button>
          ))}

          {/* Connection Error Display */}
          {activeError && (
            <div className="px-3 py-2 text-xs text-red-500 border-t border-foreground/10">
              ⚠️ {activeError}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background border-b border-foreground/10"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="max-w-[1600px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <div
            className={clsx(
              "w-8 h-8 flex items-center justify-center",
              theme === "dark" ? "bg-white" : "bg-black",
            )}
          >
            <div
              className={clsx(
                "w-3.5 h-3.5 rounded-full",
                theme === "dark" ? "bg-black" : "bg-white",
              )}
            />
          </div>
          <span className="font-black tracking-tight text-lg hidden sm:block">
            ONCY
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium tracking-widest uppercase">
            <a href="#" className="hover:opacity-70 transition-opacity">
              Collection
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              Whitepaper
            </a>
            <a href="#" className="hover:opacity-70 transition-opacity">
              Provenance
            </a>
          </nav>

          <div className="h-4 w-px bg-foreground/20 hidden md:block" />

          <WalletButton />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:opacity-70 transition-opacity"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

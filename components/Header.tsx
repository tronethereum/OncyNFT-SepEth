import React, { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun } from "lucide-react";
import clsx from "clsx";
import { useAccount, useConnect, useDisconnect } from "wagmi";

const WalletButton: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <button
        onClick={() => disconnect()}
        className="text-xs font-bold uppercase tracking-widest border border-foreground px-5 py-2 hover:opacity-70 transition-opacity hidden sm:block"
      >
        {address.slice(0, 6)}...{address.slice(-4)}
      </button>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="text-xs font-bold uppercase tracking-widest border border-foreground px-5 py-2 hover:opacity-70 transition-opacity hidden sm:block"
    >
      Connect
    </button>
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

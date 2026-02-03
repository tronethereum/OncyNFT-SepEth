import React, { useState, useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import NFTCard from "./components/NFTCard";
import Footer from "./components/Footer";
import MintModal from "./components/MintModal";
import { useCollection } from "./hooks/usecollection";
import { ThemeProvider } from "./components/ThemeProvider";
import { NFT } from "./types";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { config } from "./wagmi.config";

// Create a client for React Query
const queryClient = new QueryClient();

const AppContent: React.FC = () => {
  const [selectedNft, setSelectedNft] = useState<NFT | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // ✅ Hook is now in the right place
  const nfts = useCollection();

  const scrollToGrid = () => {
    gridRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
      <Header />

      <main>
        <Hero onExplore={scrollToGrid} />

        <section ref={gridRef} className="py-32 px-6">
          <div className="max-w-[1600px] mx-auto">
            <div className="flex items-baseline justify-between mb-16 border-b border-foreground/10 pb-6">
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
                The Gallery
              </h2>
              <span className="font-mono text-sm hidden md:block">
                Showing 1–8 of {nfts.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {nfts.map((nft) => (
                <NFTCard key={nft.id} nft={nft} onMint={setSelectedNft} />
              ))}
            </div>

            <div className="mt-32 flex justify-center">
              <button className="px-12 py-4 border border-foreground text-sm font-bold uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors">
                Load More
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <MintModal
        isOpen={!!selectedNft}
        onClose={() => setSelectedNft(null)}
        nft={selectedNft}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};

export default App;

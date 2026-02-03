import React from "react";
import { ArrowDown } from "lucide-react";

const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  return (
    <section className="min-h-screen pt-24 flex flex-col justify-center px-6 border-b border-foreground/10">
      <div className="max-w-[1600px] mx-auto w-full">
        <div className="space-y-[0.6em] mb-12">
          <h1 className="text-[clamp(3.5rem,8vw,9rem)] leading-[0.9] font-black tracking-tighter uppercase">
            Digital Oncy
            <br />
            Artifacts
          </h1>

          <h2 className="text-[clamp(2.5rem,6vw,6rem)] leading-[0.95] font-black tracking-tighter uppercase text-foreground/20">
            Series 001
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-4">
            <p className="text-lg md:text-xl font-medium leading-relaxed max-w-md">
              The inaugural collection by Oncy — a curated release of limited
              digital artifacts exploring structure, identity, and repetition in
              the digital era. Editioned, intentional, and built for permanence.
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9 flex flex-col md:items-end gap-6">
            <div className="flex gap-4">
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-foreground/50">
                  Supply
                </span>
                <span className="text-2xl font-bold font-mono">300</span>
              </div>
              <div className="w-px h-10 bg-foreground/10"></div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-foreground/50">
                  Price Starting
                </span>
                <span className="text-2xl font-bold font-mono">0.05 ETH</span>
              </div>
            </div>

            <button
              onClick={onExplore}
              className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:opacity-60 transition-opacity"
            >
              Explore Collection
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

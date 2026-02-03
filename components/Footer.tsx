import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-foreground/10">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="text-4xl font-black uppercase tracking-tighter">
            Join the
            <br />
            Cult
          </h2>
          <div className="flex gap-4">
            <input
              type="email"
              placeholder="ENTER EMAIL"
              className="bg-transparent border-b border-foreground py-2 w-full max-w-xs focus:outline-none placeholder:text-foreground/30 font-mono text-sm"
            />
            <button className="text-sm font-bold uppercase hover:opacity-50">
              Submit
            </button>
          </div>
        </div>

        <div className="flex flex-col md:items-end justify-between gap-8">
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#" className="hover:line-through decoration-2">
              Twitter
            </a>
            <a href="#" className="hover:line-through decoration-2">
              Discord
            </a>
            <a href="#" className="hover:line-through decoration-2">
              Etherscan
            </a>
            <a href="#" className="hover:line-through decoration-2">
              OpenSea
            </a>
          </div>

          <p className="text-xs font-mono text-foreground/40">
            © 2026 OncyTech. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

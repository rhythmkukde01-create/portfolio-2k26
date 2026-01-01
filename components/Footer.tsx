
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="info" className="py-40 bg-void relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mono text-[10px] text-[#d4ff00] mb-6 tracking-[0.5em] animate-pulse">
            // TRANSMISSION_READY_FOR_OUTBOUND_SIGNAL
          </div>
          <h2 className="text-6xl md:text-[8vw] font-black italic uppercase leading-none mb-12">
            Let's_Connect<span className="text-[#d4ff00]">.</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <a href="mailto:ridamkukde.dev@gmail.com" className="p-8 border border-zinc-800 hover:border-[#d4ff00] transition-all group">
               <div className="mono text-[9px] text-zinc-600 mb-2">EMAIL_PROTO</div>
               <div className="text-sm font-bold group-hover:text-[#d4ff00]">ridamkukde.dev@gmail.com</div>
            </a>
            <div className="p-8 border border-zinc-800 hover:border-[#d4ff00] transition-all group cursor-pointer">
               <div className="mono text-[9px] text-zinc-600 mb-2">LINKEDIN_INT</div>
               <div className="text-sm font-bold group-hover:text-[#d4ff00]">/in/ridamkukde</div>
            </div>
            <div className="p-8 border border-zinc-800 hover:border-[#d4ff00] transition-all group cursor-pointer">
               <div className="mono text-[9px] text-zinc-600 mb-2">GITHUB_REPOS</div>
               <div className="text-sm font-bold group-hover:text-[#d4ff00]">/rk-dev</div>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-6">
            <div className="w-px h-24 bg-gradient-to-b from-[#d4ff00] to-transparent"></div>
            <p className="mono text-[9px] text-zinc-700 max-w-sm">
              THE CONTENT OF THIS PORTFOLIO IS PROTECTED BY THE RIDAM KUKDE TECHNICAL LICENSE. UNAUTHORIZED SYSTEM REPLICATION IS DISCOURAGED.
            </p>
          </div>
        </div>
      </div>
      
      {/* Background large text */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[15vw] font-black text-white/[0.01] uppercase select-none pointer-events-none whitespace-nowrap italic">
        ARCHITECTING THE FUTURE
      </div>
    </footer>
  );
};

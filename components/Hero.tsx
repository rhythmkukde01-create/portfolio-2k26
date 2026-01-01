
import React, { useEffect, useState } from 'react';

export const Hero: React.FC = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden px-6">
      {/* Background Matrix-style subtle code stream */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none overflow-hidden select-none mono text-[8px] flex flex-wrap content-start gap-4 p-4">
        {Array.from({length: 100}).map((_, i) => (
          <div key={i} className="animate-pulse" style={{animationDelay: `${i * 0.1}s`}}>
            0x{Math.random().toString(16).slice(2, 6)} RIDAM_CORE_OVERRIDE_V1.0
          </div>
        ))}
      </div>

      <div className="container relative z-10">
        <div className="flex flex-col items-start gap-0">
          <div className="mono text-[10px] text-[#d4ff00] mb-4 tracking-[0.5em] overflow-hidden whitespace-nowrap border-r-2 border-[#d4ff00] animate-[typing_3s_steps(30)_infinite,blink_1s_infinite]">
            SYSTEM.ACCESS(PORTFOLIO_V3.0)... CONNECTED
          </div>
          
          <h1 className="text-[12vw] font-black leading-[0.8] uppercase tracking-tighter italic text-zinc-900 stroke-text">
             <span className="block text-white hover:glitch-active transition-all" style={{ transform: `translateX(${offset * 0.2}px)` }}>RIDAM</span>
             <span className="block" style={{ transform: `translateX(-${offset * 0.2}px)` }}>KUKDE</span>
          </h1>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 w-full gap-20">
            <div className="space-y-6">
              <p className="text-xl md:text-3xl font-light tracking-tight text-zinc-400 leading-tight">
                Crafting <span className="text-white font-medium italic underline decoration-[#d4ff00]/30 underline-offset-8">Robust Visual Systems</span> for high-stakes technical environments.
              </p>
              <div className="flex gap-4">
                <a href="#work" className="px-8 py-3 bg-[#d4ff00] text-black font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform active:scale-95 shadow-[0_0_20px_rgba(212,255,0,0.3)]">
                  Execute_Work_Query
                </a>
                <a href="#info" className="px-8 py-3 border border-zinc-800 text-white font-black text-xs uppercase tracking-widest hover:bg-zinc-900 transition-colors">
                  System_Specs
                </a>
              </div>
            </div>
            
            <div className="hidden md:flex flex-col justify-end items-end group">
              <div className="mono text-[10px] text-zinc-500 space-y-1 text-right group-hover:text-[#d4ff00] transition-colors">
                <p className="text-white/20">>> [HIDDEN_METADATA]</p>
                <p>Uptime: 1.5_YEARS_SDE</p>
                <p>Fluent: React.js / Node.js / MERN</p>
                <p>Optimized: UI/UX_Precision</p>
                <p>Status: Ready_For_Scale</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.1);
        }
        @keyframes typing { from { width: 0 } to { width: 100% } }
        @keyframes blink { from, to { border-color: transparent } 50% { border-color: #d4ff00 } }
        @keyframes progress { 0% { width: 0% } 50% { width: 80% } 100% { width: 64% } }
      `}</style>
    </section>
  );
};

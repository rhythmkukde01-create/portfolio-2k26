
import React, { useState } from 'react';
import { Terminal } from './Terminal';

export const Nav: React.FC = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);

  const handleResumeExtract = () => {
    setIsExtracting(true);
    // Fake decryption progress
    setTimeout(() => {
      setIsExtracting(false);
      alert('DATA_EXTRACTED: Ridam_Resume_2024.pdf');
    }, 2000);
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full p-6 flex justify-between items-start z-[100] pointer-events-none">
        <div className="pointer-events-auto">
          <div className="mono text-[10px] text-zinc-500 mb-1">SYSTEM_ID:</div>
          <a href="#" className="text-xl font-bold tracking-tighter hover:text-[#d4ff00] transition-colors flex items-baseline gap-2 group">
            RIDAM_KUKDE<span className="w-1.5 h-1.5 bg-[#d4ff00] group-hover:animate-ping"></span>
          </a>
        </div>
        
        <div className="flex flex-col items-end pointer-events-auto gap-4">
          <div className="flex gap-8 items-center">
             <button 
                onClick={() => setTerminalOpen(true)}
                className="mono text-[10px] text-zinc-500 hover:text-[#d4ff00] transition-all border border-zinc-800 px-2 py-1"
             >
               CTRL+/ TERMINAL
             </button>
             <button 
                onClick={handleResumeExtract}
                className="relative mono text-xs font-bold px-4 py-2 border border-[#d4ff00] text-[#d4ff00] hover:bg-[#d4ff00] hover:text-black transition-all group overflow-hidden"
             >
               {isExtracting ? (
                 <span className="animate-pulse">DECRYPTING...</span>
               ) : (
                 <>
                   <span className="relative z-10">[FILE_EXTRACT]</span>
                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                 </>
               )}
             </button>
          </div>
          <div className="flex gap-8">
             {['WORK', 'STACK', 'INFO'].map(item => (
               <a key={item} href={`#${item.toLowerCase()}`} className="mono text-[11px] font-bold hover:text-[#d4ff00] transition-all tracking-[0.2em]">
                 {item}
               </a>
             ))}
          </div>
        </div>
      </div>

      <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />

      {/* Resource Monitor HUD */}
      <div className="fixed bottom-6 left-6 z-[100] mono text-[9px] text-zinc-600 hidden md:block border-l border-[#d4ff00]/20 pl-4">
        <div className="flex gap-2 items-center mb-1">
          <span>MEM:</span>
          <div className="w-16 h-1 bg-zinc-900 overflow-hidden">
            <div className="h-full bg-[#d4ff00]/40 animate-[progress_5s_infinite]" style={{width: '64%'}}></div>
          </div>
        </div>
        LOC: INDORE_IN // LAT: 22.7196
      </div>
    </>
  );
};

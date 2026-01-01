
import React, { useState, useEffect, useRef } from 'react';

export const Terminal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['RIDAM_OS v0.9.2 // ACCESS_GRANTED', 'Type "help" for a list of commands.']);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    let response = `> COMMAND_NOT_FOUND: ${cmd}`;

    if (cmd === 'help') {
      response = 'AVAILABLE_CMDS: [RESUME], [WHOIS], [STACK], [CLEAR], [EXIT]';
    } else if (cmd === 'resume') {
      response = 'EXTRACTING_RESUME_DATA... [DONE]. DOWNLOADING PDF...';
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = '#'; // Replace with real resume URL
        link.download = 'Ridam_Kukde_Resume.pdf';
        link.click();
      }, 1000);
    } else if (cmd === 'whois') {
      response = 'SUBJECT: RIDAM KUKDE // ROLE: FULL_STACK_ARCHITECT // FLUENCY: 98.4% FRONTEND // STATUS: OPEN_FOR_INNOVATION';
    } else if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (cmd === 'exit') {
      onClose();
      return;
    }

    setHistory(prev => [...prev, `> ${input}`, response]);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] terminal-overlay flex items-center justify-center p-4 md:p-20">
      <div className="w-full max-w-3xl aspect-video bg-black/90 border border-[#d4ff00]/30 rounded-lg flex flex-col shadow-[0_0_50px_rgba(212,255,0,0.1)]">
        <div className="flex justify-between items-center p-4 border-b border-[#d4ff00]/10">
          <div className="mono text-[10px] text-[#d4ff00]/50 tracking-widest uppercase">ROOT@RIDAM_KUKDE: ~</div>
          <button onClick={onClose} className="text-[#d4ff00] hover:text-white transition-colors">[X]</button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 mono text-xs md:text-sm space-y-2 text-[#d4ff00]">
          {history.map((line, i) => (
            <div key={i} className={line.startsWith('>') ? 'text-white' : ''}>{line}</div>
          ))}
          <form onSubmit={handleCommand} className="flex gap-2">
            <span className="text-[#d4ff00] font-bold">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-transparent border-none outline-none flex-1 text-white"
              autoFocus
            />
          </form>
        </div>
      </div>
    </div>
  );
};

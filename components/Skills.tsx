
import React from 'react';
import { SKILL_GROUPS } from '../constants';

export const Skills: React.FC = () => {
  return (
    <section id="stack" className="py-40 bg-void border-y border-zinc-900 relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-4">
            <div className="mono text-[10px] text-[#d4ff00] mb-2 tracking-[0.3em]">TECHNICAL_CORE</div>
            <h2 className="text-5xl font-black italic uppercase mb-8">System<br />Architecture</h2>
            <p className="text-zinc-500 font-light leading-relaxed">
              My technical profile is optimized for performance-critical environments. I utilize a data-first approach to UI development, ensuring seamless flow between storage and visual layers.
            </p>
            
            <div className="mt-12 p-6 border border-zinc-800 bg-black/50">
               <div className="flex justify-between items-center mb-4">
                  <span className="mono text-[10px] text-zinc-400">FRONTEND_LOAD</span>
                  <span className="mono text-[10px] text-[#d4ff00]">95%</span>
               </div>
               <div className="w-full h-1 bg-zinc-900">
                  <div className="h-full bg-[#d4ff00]" style={{ width: '95%' }}></div>
               </div>
               <div className="flex justify-between items-center mt-4 mb-4">
                  <span className="mono text-[10px] text-zinc-400">BACKEND_STRESS</span>
                  <span className="mono text-[10px] text-blue-500">75%</span>
               </div>
               <div className="w-full h-1 bg-zinc-900">
                  <div className="h-full bg-blue-500" style={{ width: '75%' }}></div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {SKILL_GROUPS.map((group, idx) => (
              <div key={idx} className="p-8 border border-zinc-800 hover:border-[#d4ff00]/40 transition-colors group">
                <div className="flex justify-between items-start mb-6">
                  <h4 className="text-lg font-bold tracking-tight uppercase">{group.category}</h4>
                  <span className="mono text-[9px] text-zinc-600">MOD_{idx}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 bg-zinc-900/50 text-zinc-400 text-xs font-medium border border-transparent hover:border-zinc-700 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
                {/* Decorative circuit line */}
                <div className="mt-6 h-px w-0 bg-[#d4ff00]/30 group-hover:w-full transition-all duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

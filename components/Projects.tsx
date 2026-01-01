
import React from 'react';
import { PROJECTS } from '../constants';

export const Projects: React.FC = () => {
  return (
    <section id="work" className="py-40 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <div>
            <div className="mono text-[10px] text-[#d4ff00] mb-2 tracking-[0.3em]">DIRECTORY_BROWSER</div>
            <h2 className="text-5xl md:text-8xl font-black italic uppercase">Deployments<span className="text-[#d4ff00]">.</span></h2>
          </div>
          <div className="hidden lg:block mono text-[10px] text-zinc-600 text-right">
            SCANNING_FILES... <br />
            {PROJECTS.length} OBJECTS_FOUND
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px bg-zinc-900 border border-zinc-900">
          {PROJECTS.map((project, idx) => (
            <div key={idx} className="group relative bg-[#050505] p-10 md:p-16 hover:bg-[#0a0a0a] transition-all cursor-crosshair overflow-hidden">
              {/* Background index number */}
              <div className="absolute top-0 right-0 text-[20rem] font-black text-white/[0.02] leading-none select-none -translate-y-1/4 translate-x-1/4 group-hover:text-[#d4ff00]/[0.05] transition-colors">
                0{idx + 1}
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="mono text-[9px] px-2 py-0.5 border border-zinc-800 text-zinc-500 group-hover:border-[#d4ff00] group-hover:text-[#d4ff00] transition-colors uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-4xl md:text-6xl font-bold mb-6 group-hover:translate-x-4 transition-transform duration-500">{project.title}</h3>
                  <p className="text-zinc-500 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="lg:col-span-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="hud-border p-6 bg-black/40 backdrop-blur-md">
                    <p className="mono text-[10px] text-[#d4ff00] mb-4 font-bold tracking-widest uppercase">Analysis_Results</p>
                    <ul className="space-y-2">
                      {project.features.map((feature, fIdx) => (
                        <li key={fIdx} className="mono text-[10px] text-zinc-400 flex items-start gap-2">
                          <span className="text-[#d4ff00]">>></span> {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="mt-8 w-full py-3 border border-[#d4ff00] text-[#d4ff00] mono text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[#d4ff00] hover:text-black transition-all">
                      Open_Access_Point
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

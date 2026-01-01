
import React from 'react';
import { EXPERIENCE } from '../constants';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20">
          <div className="lg:w-1/3">
            <h2 className="text-6xl font-serif italic sticky top-40">Journal<span className="not-italic text-emerald-500">.</span></h2>
            <p className="mt-8 text-slate-500 font-light leading-relaxed max-w-xs">
              A record of professional growth, technical leadership, and the delivery of high-end digital products.
            </p>
          </div>
          
          <div className="lg:w-2/3 w-full">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="group mb-20 last:mb-0 pb-12 border-b border-white/5">
                <div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-8">
                  <span className="text-emerald-500 font-mono text-sm tracking-tighter">{exp.period}</span>
                  <h3 className="text-3xl font-bold">{exp.role}</h3>
                  <span className="text-slate-500 italic font-serif">@ {exp.company}</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    {exp.achievements.map((achievement, i) => (
                      <p key={i} className="text-slate-400 font-light leading-relaxed">
                        {achievement}
                      </p>
                    ))}
                  </div>
                  <div className="flex flex-col justify-end">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                      <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-4">Location</p>
                      <p className="text-white">{exp.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

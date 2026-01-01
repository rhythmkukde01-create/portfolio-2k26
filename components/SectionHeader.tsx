
import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        {title}<span className="text-emerald-500">.</span>
      </h2>
      {subtitle && <p className="text-slate-400 text-lg max-w-2xl">{subtitle}</p>}
      <div className="h-1 w-20 bg-emerald-500/50 mt-4 rounded-full"></div>
    </div>
  );
};

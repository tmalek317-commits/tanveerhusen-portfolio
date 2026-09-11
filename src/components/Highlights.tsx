import React from 'react';
import { Briefcase, GraduationCap, Code2, FolderCheck } from 'lucide-react';
import { highlightsData } from '../data/portfolioData';

export const Highlights: React.FC = () => {
  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Briefcase className="w-5 h-5 text-[#FF2D20]" />;
      case 1: return <GraduationCap className="w-5 h-5 text-amber-400" />;
      case 2: return <Code2 className="w-5 h-5 text-sky-400" />;
      case 3: return <FolderCheck className="w-5 h-5 text-emerald-400" />;
      default: return <Briefcase className="w-5 h-5 text-[#FF2D20]" />;
    }
  };

  return (
    <section className="py-8 bg-[#0F1115] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {highlightsData.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-4 rounded-xl flex items-center gap-3.5 hover:border-[#FF2D20]/40 transition-all transform hover:-translate-y-1"
            >
              <div className="p-2.5 rounded-lg bg-[#08090B] border border-white/10 flex-shrink-0">
                {getIcon(idx)}
              </div>
              <div>
                <span className="text-sm font-semibold text-white tracking-tight block leading-snug">
                  {item.label}
                </span>
                <span className="text-[11px] text-gray-500 font-mono">Verified Experience</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

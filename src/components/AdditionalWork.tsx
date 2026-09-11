import React from 'react';
import { Layers, CheckCircle2 } from 'lucide-react';
import { additionalProjects } from '../data/portfolioData';

export const AdditionalWork: React.FC = () => {
  return (
    <section className="py-16 bg-[#0F1115] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
              Portfolio Breadth
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
              Additional Project Experience
            </h2>
          </div>
          <p className="text-xs text-gray-400 font-mono max-w-md">
            Additional backend applications and business solutions contributed to during professional development.
          </p>
        </div>

        {/* Compact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {additionalProjects.map((proj, idx) => (
            <div
              key={idx}
              className="glass-card p-4 sm:p-5 rounded-xl border border-white/10 flex items-center justify-between hover:border-[#FF2D20]/40 transition-all transform hover:-translate-y-1 group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#08090B] border border-white/10 text-gray-400 group-hover:text-[#FF2D20] group-hover:border-[#FF2D20]/40 transition-all">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-[#FF2D20] transition-colors">
                    {proj.name}
                  </h3>
                  <span className="text-xs text-gray-400 font-mono">
                    {proj.category}
                  </span>
                </div>
              </div>

              <CheckCircle2 className="w-4 h-4 text-gray-600 group-hover:text-emerald-400 transition-colors" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

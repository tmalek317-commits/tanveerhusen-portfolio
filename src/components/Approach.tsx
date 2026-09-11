import React from 'react';
import { Cpu, ArrowRight } from 'lucide-react';
import { developmentSteps } from '../data/portfolioData';

export const Approach: React.FC = () => {
  return (
    <section className="py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <Cpu className="w-3.5 h-3.5" />
            Engineering Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How I Approach Development
          </h2>
          <p className="text-gray-400 text-base">
            A structured, 6-step backend engineering workflow for reliable application delivery.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {developmentSteps.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-6 rounded-2xl border border-white/10 hover:border-[#FF2D20]/40 transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#08090B] border border-[#FF2D20]/40 text-[#FF2D20] font-mono text-base font-extrabold flex items-center justify-center group-hover:bg-[#FF2D20] group-hover:text-white transition-all shadow-md">
                    {item.step}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-[#FF2D20] transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#FF2D20] transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 text-[11px] text-gray-500 font-mono">
                Step 0{idx + 1} of 06
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

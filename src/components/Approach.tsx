import React from 'react';
import { Cpu } from 'lucide-react';
import { developmentSteps } from '../data/portfolioData';

export const Approach: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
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

        {/* Steps */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {developmentSteps.map((item) => (
            <li key={item.step} className="flex gap-4">
              <span className="text-[#FF2D20] font-mono text-lg font-bold">{item.step}</span>
              <div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mt-1">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
};

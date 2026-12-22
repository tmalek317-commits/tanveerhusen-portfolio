import React from 'react';
import { Server, ShieldCheck, Webhook, Wrench, Sparkles } from 'lucide-react';
import { whatIBringCards } from '../data/portfolioData';

export const WhatIBring: React.FC = () => {
  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Server className="w-6 h-6 text-[#FF2D20]" />;
      case 1: return <ShieldCheck className="w-6 h-6 text-amber-400" />;
      case 2: return <Webhook className="w-6 h-6 text-sky-400" />;
      case 3: return <Wrench className="w-6 h-6 text-emerald-400" />;
      default: return <Server className="w-6 h-6 text-[#FF2D20]" />;
    }
  };

  return (
    <section className="py-16 md:py-20 bg-[#0F1115] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Core Value Add
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I Bring to a Project
          </h2>
          <p className="text-gray-400 text-base">
            Tangible engineering strengths for team contributions, freelance software, or full-time backend roles.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whatIBringCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-card p-7 rounded-2xl border border-white/10 hover:border-[#FF2D20]/40 transition-all duration-300 transform hover:-translate-y-1 group flex gap-5"
            >
              <div className="p-3.5 rounded-xl bg-[#08090B] border border-white/10 group-hover:border-[#FF2D20]/50 transition-all flex-shrink-0 h-fit">
                {getIcon(idx)}
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-[#FF2D20] transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  "{card.description}"
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

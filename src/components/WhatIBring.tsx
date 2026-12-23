import React from 'react';
import { Server, ShieldCheck, Webhook, Wrench, Sparkles } from 'lucide-react';
import { whatIBringCards } from '../data/portfolioData';

export const WhatIBring: React.FC = () => {
  const getIcon = (index: number) => {
    switch (index) {
      case 0: return <Server className="w-6 h-6 text-accent" />;
      case 1: return <ShieldCheck className="w-6 h-6 text-accent" />;
      case 2: return <Webhook className="w-6 h-6 text-accent" />;
      case 3: return <Wrench className="w-6 h-6 text-ok" />;
      default: return <Server className="w-6 h-6 text-accent" />;
    }
  };

  return (
    <section className="py-16 md:py-20 bg-surface relative border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            Core Value Add
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">
            What I Bring to a Project
          </h2>
          <p className="text-muted text-base">
            Tangible engineering strengths for team contributions, freelance software, or full-time backend roles.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whatIBringCards.map((card, idx) => (
            <div
              key={idx}
              className="panel p-7 rounded-2xl duration-300 transform hover:-translate-y-1 group flex gap-5"
            >
              <div className="p-3.5 rounded-xl bg-page border border-line group-hover:border-accent/50 transition-all flex-shrink-0 h-fit">
                {getIcon(idx)}
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-ink tracking-wide group-hover:text-accent transition-colors">
                  {card.title}
                </h3>
                <p className="text-body text-sm leading-relaxed">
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

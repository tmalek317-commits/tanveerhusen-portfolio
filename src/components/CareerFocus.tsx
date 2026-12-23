import React from 'react';
import { Target } from 'lucide-react';
import { careerFocusText, careerFocusBadges } from '../data/portfolioData';

export const CareerFocus: React.FC = () => {
  return (
    <section className="py-14 bg-surface border-y border-line relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="panel p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="space-y-2 text-center md:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase">
              <Target className="w-3.5 h-3.5" />
              Currently Focused On
            </div>
            <p className="text-body text-base leading-relaxed">
              "{careerFocusText}"
            </p>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2.5 justify-center md:justify-end">
            {careerFocusBadges.map((badge, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-xl bg-page border border-accent/30 text-ink text-xs font-semibold hover:border-accent hover:text-accent transition-colors"
              >
                {badge}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

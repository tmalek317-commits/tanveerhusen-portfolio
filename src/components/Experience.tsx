import React from 'react';
import { Briefcase, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-20 bg-[#0F1115] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <Briefcase className="w-3.5 h-3.5" />
            Career History
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="text-gray-400 text-base">
            Hands-on software development experience building business applications & backend workflows.
          </p>
        </div>

        {/* Experience Main Card */}
        <div className="glass-card p-6 sm:p-10 rounded-2xl border border-white/10 space-y-8 relative overflow-hidden red-border-glow">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/40 text-[#FF2D20] font-mono text-xs font-bold">
                  Current Role
                </span>
                <span className="text-xs text-gray-400 font-mono">Backend Development</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                {experienceData.position}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-sm font-mono text-gray-300 bg-[#08090B] px-4 py-2 rounded-xl border border-white/10 w-fit">
              <Calendar className="w-4 h-4 text-[#FF2D20]" />
              <span>{experienceData.period}</span>
            </div>
          </div>

          {/* Overview */}
          <div className="p-4 rounded-xl bg-[#08090B] border border-white/5 text-gray-300 text-base leading-relaxed">
            <p>{experienceData.description}</p>
          </div>

          {/* Key Responsibilities Grid */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF2D20]" />
              Key responsibilities
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {experienceData.responsibilities.map((resp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#08090B]/60 border border-white/5 text-sm text-gray-300 flex items-start gap-3 hover:border-[#FF2D20]/30 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF2D20] flex-shrink-0 mt-0.5" />
                  <span className="leading-snug">{resp}</span>
                </div>
              ))}
            </div>

            {experienceData.note && (
              <p className="text-sm text-gray-400">{experienceData.note}</p>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

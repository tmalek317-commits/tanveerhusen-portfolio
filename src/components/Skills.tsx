import React from 'react';
import { Code2, CheckCircle, Flame, Sparkles } from 'lucide-react';
import { skillGroupsData } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getBadgeStyle = (level?: string, highlight?: boolean) => {
    if (highlight || level === 'Primary') {
      return 'bg-[#FF2D20]/15 border-[#FF2D20]/40 text-[#FF2D20] shadow-[0_0_12px_rgba(255,45,32,0.25)] font-semibold';
    }
    if (level === 'Working Knowledge') {
      return 'bg-sky-500/10 border-sky-500/30 text-sky-300 font-medium';
    }
    return 'bg-gray-800/40 border-gray-700 text-gray-400 text-xs';
  };

  return (
    <section id="skills" className="py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <Code2 className="w-3.5 h-3.5" />
            Capabilities & Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills
          </h2>
          <p className="text-gray-400 text-base">
            Categorized technical stack and real-world backend engineering competencies.
          </p>
        </div>

        {/* Primary Stack Spotlight */}
        <div className="mb-12 glass-card p-6 sm:p-8 rounded-2xl border-2 border-[#FF2D20]/30 red-glow-subtle bg-gradient-to-r from-[#12151A] via-[#0F1115] to-[#12151A]">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#FF2D20] text-white">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white tracking-wide">
                  PRIMARY TECHNOLOGIES
                </h3>
                <p className="text-xs text-gray-400 font-mono">Core Backend Specialization</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FF2D20]/20 border border-[#FF2D20] text-[#FF2D20] text-xs font-bold font-mono">
              Core Focus
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skillGroupsData[0].items.map((skill, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#08090B] border border-[#FF2D20]/40 flex flex-col items-center justify-center text-center space-y-2 hover:border-[#FF2D20] hover:shadow-[0_0_20px_rgba(255,45,32,0.3)] transition-all transform hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-full bg-[#FF2D20]/20 flex items-center justify-center text-[#FF2D20] font-bold font-mono text-sm">
                  {skill.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="text-base font-bold text-white tracking-wide">{skill.name}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#FF2D20]/20 text-[#FF2D20] text-[11px] font-mono font-semibold">
                  Primary
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroupsData.slice(1).map((group, idx) => (
            <div
              key={idx}
              className="glass-card p-6 sm:p-7 rounded-2xl border border-white/10 space-y-4 hover:border-[#FF2D20]/30 transition-all"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-base font-bold text-white tracking-wider font-mono uppercase flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#FF2D20]" />
                  {group.category}
                </h3>
                <span className="text-xs text-gray-500 font-mono">
                  {group.items.length} Skills
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {group.items.map((skill, itemIdx) => (
                  <div
                    key={itemIdx}
                    className={`px-3.5 py-2 rounded-xl border text-xs flex items-center gap-2 transition-all ${getBadgeStyle(
                      skill.level,
                      skill.highlight
                    )}`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span className="font-semibold">{skill.name}</span>
                    {skill.level && (
                      <span className="ml-1 text-[10px] opacity-75 font-mono">
                        • {skill.level}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

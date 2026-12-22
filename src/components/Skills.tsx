import React from 'react';
import { Code2, Server, Plug, Monitor, Database } from 'lucide-react';
import { skillGroupsData } from '../data/portfolioData';

const groupIcons = { Server, Plug, Monitor, Database };

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <Code2 className="w-3.5 h-3.5" />
            Capabilities & Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills
          </h2>
          <p className="text-gray-400 text-base">
            The languages, frameworks and services I build with. My core stack is highlighted in red.
          </p>
        </div>

        {/* Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroupsData.map((group) => {
            const Icon = groupIcons[group.icon];
            return (
              <div key={group.category} className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5 mb-4">
                  <Icon className="w-5 h-5 text-[#FF2D20]" />
                  {group.category}
                </h3>

                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill.name}
                      className={`px-3 py-1.5 rounded-lg border text-sm ${
                        skill.highlight
                          ? 'border-[#FF2D20]/50 bg-[#FF2D20]/10 text-white font-semibold'
                          : 'border-white/10 bg-[#08090B] text-gray-300'
                      }`}
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

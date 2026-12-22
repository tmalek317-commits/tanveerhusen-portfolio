import React from 'react';
import { Server, Layers, Webhook, Database, ShieldCheck, Wrench } from 'lucide-react';
import { servicesData } from '../data/portfolioData';

export const WhatIDo: React.FC = () => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server': return <Server className="w-6 h-6 text-[#FF2D20]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-amber-400" />;
      case 'Webhook': return <Webhook className="w-6 h-6 text-sky-400" />;
      case 'Database': return <Database className="w-6 h-6 text-indigo-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-rose-400" />;
      default: return <Server className="w-6 h-6 text-[#FF2D20]" />;
    }
  };

  return (
    <section className="py-16 md:py-20 bg-[#0F1115] relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="inline-block px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            Services & Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            What I Do
          </h2>
          <p className="text-gray-400 text-base">
            Core backend engineering, API systems, and business application workflows.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, idx) => (
            <div
              key={idx}
              className="glass-card p-5 sm:p-6 rounded-2xl border border-white/10 hover:border-[#FF2D20]/40 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-[#08090B] border border-white/10 group-hover:border-[#FF2D20]/50 transition-all">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-mono text-gray-400 group-hover:text-[#FF2D20] transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#FF2D20] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

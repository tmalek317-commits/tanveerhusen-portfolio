import React from 'react';
import { User, Code2, Cpu, CheckCircle2, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
              <User className="w-3.5 h-3.5" />
              About Me
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Backend-focused developer with a passion for building <span className="text-[#FF2D20]">practical web solutions</span>.
            </h2>

            <div className="space-y-4 text-gray-300 text-base leading-relaxed">
              <p>
                {personalInfo.aboutDetailed}
              </p>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#0F1115] border border-white/10 space-y-1">
                <div className="text-xs text-gray-500 font-mono">Location</div>
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF2D20]" />
                  {personalInfo.location}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0F1115] border border-white/10 space-y-1">
                <div className="text-xs text-gray-500 font-mono">Core Focus</div>
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#FF2D20]" />
                  Laravel & Core PHP Development
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual "WHAT I WORK WITH" Panel */}
          <div className="lg:col-span-5">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 relative overflow-hidden red-border-glow transition-all">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-[#FF2D20]" />
                  <h3 className="font-bold text-white text-base tracking-wider uppercase font-mono">
                    WHAT I WORK WITH
                  </h3>
                </div>
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Core Stack
                </span>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-3">
                {personalInfo.whatIWorkWith.map((item, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-2 rounded-xl bg-[#08090B] border border-white/10 text-gray-200 text-sm font-medium flex items-center gap-2 hover:border-[#FF2D20]/50 hover:text-white transition-all transform hover:-translate-y-0.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#FF2D20]"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-xl bg-[#08090B] border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                  <span>Primary Backend Architecture</span>
                  <span className="text-[#FF2D20]">PHP 8+ / Laravel</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-gray-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#FF2D20] to-amber-500 rounded-full w-full"></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

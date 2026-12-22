import React from 'react';
import { User, Code2, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column - Text Content */}
          <div className="lg:col-span-8 space-y-6">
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
          </div>

          {/* Right Column - Quick Specs */}
          <div className="lg:col-span-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="p-4 rounded-xl bg-[#0F1115] border border-white/10 space-y-1">
                <div className="text-xs text-gray-400 font-mono">Location</div>
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF2D20]" />
                  {personalInfo.location}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0F1115] border border-white/10 space-y-1">
                <div className="text-xs text-gray-400 font-mono">Core Focus</div>
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#FF2D20]" />
                  Laravel & Core PHP Development
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowDown, Mail, FileText, Sparkles, Send, ExternalLink } from 'lucide-react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { personalInfo } from '../data/portfolioData';
import { CodeVisualizer } from './CodeVisualizer';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const scrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-radial-gradient">
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Headline & Information */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status & Category Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF2D20]/10 border border-[#FF2D20]/30 text-[#FF2D20] text-xs font-mono font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                LARAVEL / PHP DEVELOPER
              </span>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                {personalInfo.status}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-[#FF2D20]">Reliable Web Applications</span> with Laravel & PHP.
            </h1>

            {/* Supporting Subheadline */}
            <p className="text-lg sm:text-xl font-medium text-gray-300 leading-relaxed border-l-2 border-[#FF2D20] pl-4 py-1">
              {personalInfo.subHeadline}
            </p>

            {/* Supporting Paragraph */}
            <p className="text-base text-gray-400 leading-relaxed">
              {personalInfo.aboutParagraph}
            </p>

            {/* Action Buttons & Links */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                onClick={scrollToWork}
                className="px-6 py-3.5 rounded-xl bg-[#FF2D20] text-white font-semibold text-sm flex items-center gap-2.5 shadow-[0_0_25px_rgba(255,45,32,0.4)] hover:bg-[#E02619] hover:shadow-[0_0_30px_rgba(255,45,32,0.6)] transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>View Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="px-6 py-3.5 rounded-xl bg-[#12151A] text-white border border-white/10 font-semibold text-sm flex items-center gap-2 hover:bg-[#1A1F26] hover:border-[#FF2D20]/40 transition-all cursor-pointer"
              >
                <span>Let's Connect</span>
                <Send className="w-4 h-4 text-[#FF2D20]" />
              </a>

              <button
                onClick={onOpenResume}
                className="px-5 py-3.5 rounded-xl bg-transparent text-gray-300 hover:text-white border border-dashed border-gray-700 hover:border-[#FF2D20] text-sm font-medium flex items-center gap-2 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#FF2D20]" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Direct Quick Contacts */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 hover:text-[#FF2D20] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF2D20]" />
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#FF2D20] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-[#FF2D20]" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-3 h-3 text-gray-500" />
              </a>
            </div>

          </div>

          {/* Right Column - Code Visualizer Panel */}
          <div className="lg:col-span-5 w-full">
            <CodeVisualizer />
          </div>

        </div>
      </div>
    </section>
  );
};

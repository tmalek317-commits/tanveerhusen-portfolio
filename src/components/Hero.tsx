import React from 'react';
import { ArrowDown, Mail, FileText, Sparkles, Send, ExternalLink } from 'lucide-react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { personalInfo } from '../data/portfolioData';
import { CodeVisualizer } from './CodeVisualizer';

export const Hero: React.FC = () => {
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF2D20]/10 border border-[#FF2D20]/30 text-[#FF2D20] text-xs font-mono font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                {personalInfo.title}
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
                className="btn btn-primary"
              >
                <span>View Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="btn btn-secondary"
              >
                <span>Let's Connect</span>
                <Send className="w-4 h-4 text-[#FF2D20]" />
              </a>

              <a
                href="/Tanveerhusen-Malek-Resume.pdf"
                download="Tanveerhusen_Malek_Resume.pdf"
                className="btn btn-secondary"
              >
                <FileText className="w-4 h-4 text-[#FF2D20]" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Direct Quick Contacts */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <a
                href={`mailto:${personalInfo.email}`}
                className="py-1 flex items-center gap-2 hover:text-[#FF2D20] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF2D20]" />
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 flex items-center gap-2 hover:text-[#FF2D20] transition-colors"
              >
                <LinkedInIcon className="w-4 h-4 text-[#FF2D20]" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-3 h-3 text-gray-400" />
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

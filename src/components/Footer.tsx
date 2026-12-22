import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#08090B] border-t border-white/10 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10 items-center">
          
          {/* Logo & Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#12151A] border border-[#FF2D20]/40 flex items-center justify-center text-[#FF2D20] font-bold font-mono text-lg">
                {personalInfo.logoText}
              </div>
              <div>
                <span className="font-bold text-white text-lg tracking-tight block">
                  {personalInfo.name}
                </span>
                <span className="text-xs text-[#FF2D20] font-mono font-semibold">
                  {personalInfo.title}
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
              Backend-focused developer building practical business applications, API integrations, database systems, and secure application workflows.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-1 text-sm font-medium text-gray-400">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="py-2 hover:text-[#FF2D20] transition-colors">Home</a>
            <a href="#about" onClick={(e) => handleNavClick(e, '#about')} className="py-2 hover:text-[#FF2D20] transition-colors">About</a>
            <a href="#skills" onClick={(e) => handleNavClick(e, '#skills')} className="py-2 hover:text-[#FF2D20] transition-colors">Skills</a>
            <a href="#experience" onClick={(e) => handleNavClick(e, '#experience')} className="py-2 hover:text-[#FF2D20] transition-colors">Experience</a>
            <a href="#work" onClick={(e) => handleNavClick(e, '#work')} className="py-2 hover:text-[#FF2D20] transition-colors">Work</a>
            <a href="#education" onClick={(e) => handleNavClick(e, '#education')} className="py-2 hover:text-[#FF2D20] transition-colors">Education</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="py-2 hover:text-[#FF2D20] transition-colors">Contact</a>
          </div>

          {/* Social Links & Back to top */}
          <div className="md:col-span-3 flex items-center md:justify-end gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-xl bg-[#12151A] border border-white/10 text-gray-400 hover:text-[#FF2D20] hover:border-[#FF2D20]/40 transition-colors"
              title="Email Tanveerhusen"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#12151A] border border-white/10 text-gray-400 hover:text-[#FF2D20] hover:border-[#FF2D20]/40 transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-[#FF2D20]/15 border border-[#FF2D20]/40 text-[#FF2D20] hover:bg-[#FF2D20] hover:text-white transition-all cursor-pointer ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-gray-400 gap-4">
          <p>© 2026 {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Built with React, TypeScript & Tailwind CSS</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

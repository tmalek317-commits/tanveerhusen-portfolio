import React, { useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Layers, Cpu, ShieldCheck, Code2 } from 'lucide-react';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div
        className="bg-[#0F1115] border border-white/15 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-y-auto flex flex-col justify-between scrollbar-thin relative text-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[#12151A] px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-[#FF2D20]/20 text-[#FF2D20]">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xs text-gray-400 font-mono uppercase tracking-wider">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#08090B] border border-white/10 text-gray-400 hover:text-white hover:border-[#FF2D20] transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Overview Section */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FF2D20] font-mono uppercase tracking-wider flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              Project Overview & Purpose
            </h4>
            <p className="text-base sm:text-lg text-gray-200 leading-relaxed bg-[#08090B] p-4 rounded-xl border border-white/5">
              {project.description}
            </p>
          </div>

          {/* Tech Stack Badges */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gray-400 font-mono uppercase tracking-wider">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {project.technology.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-[#12151A] border border-[#FF2D20]/40 text-[#FF2D20] text-xs font-mono font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Workflow Diagram */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-sky-400 font-mono uppercase tracking-wider">
              Primary System Workflow Flowchart
            </h4>
            <div className="p-4 sm:p-5 rounded-xl bg-[#08090B] border border-white/10 overflow-x-auto">
              <div className="flex items-center gap-2 font-mono text-xs text-gray-200 min-w-[550px]">
                {project.workflow.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className="px-3.5 py-2 rounded-lg bg-[#12151A] border border-white/10 text-center font-medium shadow-sm flex-shrink-0 text-gray-200">
                      {step}
                    </div>
                    {idx < project.workflow.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#FF2D20] flex-shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {project.secondaryWorkflow && (
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2 font-mono text-xs text-gray-200 min-w-[300px]">
                  <span className="text-gray-500 mr-2 text-[11px]">Realtime Sub-system:</span>
                  {project.secondaryWorkflow.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <div className="px-3 py-1.5 rounded-lg bg-[#12151A] border border-emerald-500/30 text-emerald-300 font-medium flex-shrink-0">
                        {step}
                      </div>
                      {idx < project.secondaryWorkflow!.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Key Features & My Contribution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Key Features */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-amber-400" />
                Key Features
              </h4>
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-2 scrollbar-thin">
                {project.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-[#08090B] border border-white/5 text-xs text-gray-300 flex items-center gap-2.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* My Contribution */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                My Direct Technical Contribution
              </h4>
              <div className="p-4 rounded-xl bg-[#08090B] border border-emerald-500/20 text-sm text-emerald-200 leading-relaxed h-full">
                <p>{project.contribution}</p>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-gray-400 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Backend Operations & MySQL Business Logic</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#12151A] px-6 py-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#FF2D20] text-white font-semibold text-sm hover:bg-[#E02619] transition-all cursor-pointer"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};

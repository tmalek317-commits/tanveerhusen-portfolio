import React from 'react';
import { X, CheckCircle2, ArrowRight, Layers, Cpu, ShieldCheck, Code2 } from 'lucide-react';
import type { Project } from '../types';
import { useModalDialog } from '../hooks/useModalDialog';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const dialogRef = useModalDialog(project !== null, onClose);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onMouseDown={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault(); // keep the focus that closing restores
        onClose();
      }}
    >
      
      {/* Modal Card */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        className="focus:outline-none bg-[#0F1115] border border-white/15 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-y-auto flex flex-col justify-between scrollbar-thin relative text-gray-200"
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
              <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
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
                  <span className="text-gray-400 mr-2 text-xs">Notification Sub-system:</span>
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
                Key Work
              </h4>
              <div className="space-y-2">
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
              <div className="p-4 rounded-xl bg-[#08090B] border border-emerald-500/20 text-sm text-emerald-200 leading-relaxed">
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
            className="btn btn-primary"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
};

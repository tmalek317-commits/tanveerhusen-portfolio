import React, { useState } from 'react';
import { FolderCheck, ArrowRight, Eye, Layers } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import type { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const SelectedWork: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <FolderCheck className="w-3.5 h-3.5" />
            Project Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Selected Work
          </h2>
          <p className="text-gray-400 text-base">
            Real-world applications and business solutions I've contributed to.
          </p>
        </div>

        {/* Featured Projects Cards */}
        <div className="space-y-10">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.id}
              className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-[#FF2D20]/40 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group red-border-glow"
            >
              {/* Left Side Info */}
              <div className="lg:col-span-7 space-y-5">
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-[#FF2D20]/15 border border-[#FF2D20]/30 text-[#FF2D20] text-xs font-mono font-semibold">
                    {project.category}
                  </span>
                  <span className="text-xs text-gray-500 font-mono">Project 0{idx + 1}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#FF2D20] transition-colors">
                  {project.name}
                </h3>

                <p className="text-gray-300 text-base leading-relaxed">
                  "{project.description}"
                </p>

                {/* Contribution Badge Box */}
                <div className="p-3.5 rounded-xl bg-[#08090B] border border-white/5 space-y-1">
                  <span className="text-[11px] text-[#FF2D20] font-mono font-semibold uppercase">
                    My Technical Contribution:
                  </span>
                  <p className="text-xs text-gray-300 italic">
                    "{project.contribution}"
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.technology.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-3 py-1 rounded-lg bg-[#12151A] border border-white/10 text-gray-300 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="pt-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-5 py-2.5 rounded-xl bg-[#12151A] border border-white/15 text-white font-medium text-sm flex items-center gap-2 hover:bg-[#FF2D20] hover:border-[#FF2D20] transition-all cursor-pointer shadow-md"
                  >
                    <Eye className="w-4 h-4 text-[#FF2D20] group-hover:text-white" />
                    <span>View Details</span>
                  </button>
                </div>

              </div>

              {/* Right Side Workflow Flowchart */}
              <div className="lg:col-span-5 w-full">
                <div className="p-4 sm:p-5 rounded-xl bg-[#08090B] border border-white/10 space-y-4 overflow-x-auto scrollbar-thin">
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 pb-2 border-b border-white/5 gap-2">
                    <span className="flex items-center gap-1.5 text-white truncate font-semibold">
                      <Layers className="w-3.5 h-3.5 text-[#FF2D20] flex-shrink-0" />
                      Visual Application Workflow
                    </span>
                    <span className="text-[11px] text-gray-500 flex-shrink-0">Execution Flow</span>
                  </div>

                  {/* Primary Diagram */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                      {project.workflow.map((step, stepIdx) => (
                        <React.Fragment key={stepIdx}>
                          <div className="px-2.5 py-1 rounded bg-[#12151A] border border-white/10 text-gray-200 text-[11px] flex-shrink-0 font-medium">
                            {step}
                          </div>
                          {stepIdx < project.workflow.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#FF2D20] flex-shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Secondary Diagram if applicable */}
                  {project.secondaryWorkflow && (
                    <div className="pt-2 border-t border-white/5 space-y-1.5">
                      <span className="text-[10px] text-gray-500 font-mono block">Notification Sub-system:</span>
                      <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                        {project.secondaryWorkflow.map((step, stepIdx) => (
                          <React.Fragment key={stepIdx}>
                            <div className="px-2.5 py-1 rounded bg-[#12151A] border border-emerald-500/30 text-emerald-300 text-[11px] flex-shrink-0 font-medium">
                              {step}
                            </div>
                            {stepIdx < project.secondaryWorkflow!.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

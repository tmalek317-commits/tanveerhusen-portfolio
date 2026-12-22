import React, { useState } from 'react';
import { FolderCheck, Eye } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import type { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const SelectedWork: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="py-16 md:py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <article key={project.id} className="glass-card p-6 rounded-2xl flex flex-col gap-4">
              <div>
                <h3 className="text-2xl font-extrabold text-white">{project.name}</h3>
                <p className="text-sm text-[#FF2D20] font-medium mt-1">{project.category}</p>
              </div>

              <p className="text-gray-300 text-base leading-relaxed">{project.contribution}</p>

              <ul className="flex flex-wrap gap-2">
                {project.technology.map((tech) => (
                  <li
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-[#08090B] border border-white/10 text-gray-300 text-xs font-mono"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSelectedProject(project)}
                aria-label={`View details of ${project.name}`}
                className="btn btn-secondary mt-auto self-start"
              >
                <Eye className="w-4 h-4 text-[#FF2D20]" />
                <span>View Details</span>
              </button>
            </article>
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

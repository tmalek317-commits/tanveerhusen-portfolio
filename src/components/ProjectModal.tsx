import React from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, ArrowRight, Layers } from 'lucide-react';
import type { Project } from '../types';
import { useModalDialog } from '../hooks/useModalDialog';
import { canMove, gsap, useGSAP } from '../lib/gsap';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const WorkflowSteps = ({ steps }: { steps: string[] }) => (
  <ol className="flex flex-wrap items-center gap-2 text-sm">
    {steps.map((step, i) => (
      <li key={step} className="flex items-center gap-2">
        {i > 0 && <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-accent" />}
        <span className="rounded-lg border border-line bg-card px-3.5 py-2 font-medium text-body">{step}</span>
      </li>
    ))}
  </ol>
);

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const dialogRef = useModalDialog(project !== null, onClose);

  useGSAP(() => {
    if (!project || !canMove()) return;
    gsap.from(dialogRef.current!.parentElement, { autoAlpha: 0, duration: 0.3 });
    gsap.fromTo(
      dialogRef.current,
      { clipPath: 'inset(100% 0% 0% 0% round 1rem)', y: 80 },
      { clipPath: 'inset(0% 0% 0% 0% round 1rem)', y: 0, duration: 0.8, ease: 'power4.out', clearProps: 'clipPath,transform' },
    );
  }, [project]);

  if (!project) return null;

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/70 backdrop-blur-md"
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
        className="focus:outline-none bg-surface border border-line w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-y-auto flex flex-col justify-between scrollbar-thin relative text-body"
      >
        {/* Header */}
        <div className="sticky top-0 z-20 bg-card px-6 py-4 border-b border-line flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-lg bg-accent/20 text-accent">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <span className="text-sm text-muted">
                {project.category}
              </span>
              <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
                {project.name}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-xl bg-page border border-control text-muted hover:text-ink hover:border-accent transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Overview Section */}
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-ink">Overview</h4>
            <p className="text-base sm:text-lg text-body leading-relaxed bg-page p-4 rounded-xl border border-line/60">
              {project.description}
            </p>
          </div>

          {/* Screenshots: each opens full size, which matters on a phone */}
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-ink">Screens</h4>
            <div className="space-y-6">
              {[project.cover, ...project.screens].map((shot) => {
                const tall = shot.height > shot.width;
                return (
                  <figure key={shot.src} className={tall ? 'mx-auto max-w-xs' : undefined}>
                    <a href={shot.src} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-accent">
                      <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" decoding="async" className="h-auto w-full" />
                      <span className="sr-only"> (opens full size in a new tab)</span>
                    </a>
                    <figcaption className="mt-2 text-sm text-body">{shot.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-ink">Technology</h4>
            <div className="flex flex-wrap gap-2.5">
              {project.technology.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-card border border-accent/40 text-accent text-sm font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Visual Workflow Diagram */}
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-ink">How it works</h4>
            <div className="space-y-5 rounded-xl border border-line bg-page p-4 sm:p-5">
              <WorkflowSteps steps={project.workflow} />
              {project.secondaryWorkflow && (
                <div className="space-y-3 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-accent">{project.secondaryWorkflow.label}</p>
                  <WorkflowSteps steps={project.secondaryWorkflow.steps} />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-lg font-bold text-ink">My contribution</h4>
            <p className="text-base leading-relaxed text-body">{project.contribution}</p>
            <ul className="grid gap-x-8 gap-y-3 pt-2 md:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex gap-3 text-base leading-relaxed text-body">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-card px-6 py-4 border-t border-line flex justify-end">
          <button
            onClick={onClose}
            className="btn btn-primary"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>,
    document.body,
  );
};

import { additionalProjects } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { FloodRow } from './FloodRow';

export const AdditionalWork = () => {
  const scope = useReveal<HTMLElement>();

  return (
    <section ref={scope} aria-labelledby="more-work" className="bg-surface pb-24 pt-10 md:pb-32 md:pt-24">
      <div className="wrap mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2 id="more-work" data-lines className="display text-ink text-[clamp(1.6rem,3vw,2.75rem)]">Additional project experience</h2>
        <p data-rise className="max-w-sm text-muted">Other business applications I contributed to during professional development.</p>
      </div>
      <ul>
        {additionalProjects.map((project) => (
          <FloodRow key={project.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 md:py-6">
            <span className="display text-[clamp(1.6rem,3.6vw,3.25rem)] text-ink transition-all duration-300 group-hover/row:translate-x-4 group-hover/row:text-on-flood">
              {project.name}
            </span>
            <span className="text-muted transition-colors duration-300 group-hover/row:text-on-flood">{project.category}</span>
          </FloodRow>
        ))}
      </ul>
    </section>
  );
};

import { skillGroupsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const Skills = () => {
  const scope = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={scope} className="wrap py-24 md:py-36">
      <div className="mb-12 flex flex-col gap-4 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
        <h2 data-lines className="title">Technical skills</h2>
        <p data-rise className="max-w-sm text-lg leading-relaxed text-body">
          The languages, frameworks and services I build with. My core stack is in <span className="font-bold text-accent">gold</span>.
        </p>
      </div>

      {skillGroupsData.map((group) => (
        <div key={group.category} className="relative grid gap-4 py-8 lg:grid-cols-[16rem_1fr] lg:gap-10 lg:py-10">
          <span data-rule className="absolute inset-x-0 top-0 h-px bg-line" />
          <h3 data-rise className="text-lg font-bold text-ink">{group.category}</h3>
          <ul className="group/list flex flex-wrap gap-x-[0.7em] gap-y-1 text-[clamp(1.25rem,2.5vw,2.25rem)] font-medium leading-tight tracking-tight">
            {group.items.map((skill, i) => (
              <li key={skill.name} data-rise>
                <span
                  className={`transition-opacity duration-300 group-hover/list:opacity-30 hover:opacity-100! ${
                    skill.highlight ? 'font-bold text-accent' : 'text-ink'
                  }`}
                >
                  {skill.name}
                  {i < group.items.length - 1 && <span className="text-muted">,</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

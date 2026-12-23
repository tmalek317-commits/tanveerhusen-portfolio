import { skillGroupsData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const Skills = () => {
  const scope = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={scope} className="wrap py-24 md:py-36">
      <h2 data-lines className="title mb-12 md:mb-20">Technical skills</h2>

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

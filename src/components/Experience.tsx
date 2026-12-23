import { experienceData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const Experience = () => {
  const scope = useReveal<HTMLElement>();

  return (
    <section id="experience" ref={scope} className="border-t border-line bg-surface py-24 md:py-36">
      <div className="wrap">
        <h2 data-lines className="title">Professional experience</h2>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-2 lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-rise className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="rounded-full bg-flood px-3.5 py-1 text-sm font-bold text-on-flood">Current role</span>
              <h3 className="display text-[clamp(1.6rem,2.6vw,2.4rem)] text-ink">{experienceData.position}</h3>
            </div>
            <p data-rise className="mt-5 text-lg font-semibold text-accent">{experienceData.period}</p>
            <p data-rise className="mt-3 max-w-md text-lg leading-relaxed text-body">{experienceData.description}</p>
            {experienceData.note && <p data-rise className="mt-3 text-muted">{experienceData.note}</p>}
          </div>

          <ul aria-label="Key responsibilities">
            {experienceData.responsibilities.map((item) => (
              <li key={item} className="relative py-6 first:pt-0 first:[&>[data-rule]]:hidden">
                <span data-rule className="absolute inset-x-0 top-0 h-px bg-line" />
                <p data-rise className="text-lg font-medium leading-relaxed text-ink md:text-xl">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

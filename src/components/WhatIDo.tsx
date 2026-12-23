import { servicesData } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { FloodRow } from './FloodRow';

export const WhatIDo = () => {
  const scope = useReveal<HTMLElement>();

  return (
    <section ref={scope} aria-labelledby="services" className="pt-24 md:pt-36">
      <div className="wrap mb-10 md:mb-16">
        <h2 id="services" data-lines className="title">What I do</h2>
      </div>
      <ul>
        {servicesData.map((service) => (
          <FloodRow key={service.title} className="grid gap-3 py-7 md:py-9 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
            <h3 className="display text-[clamp(1.6rem,3.4vw,3.1rem)] text-ink transition-all duration-300 group-hover/row:translate-x-4 group-hover/row:text-on-flood">
              {service.title}
            </h3>
            <p className="max-w-xl text-base leading-relaxed text-body transition-colors duration-300 group-hover/row:text-on-flood md:text-lg">
              {service.description}
            </p>
          </FloodRow>
        ))}
      </ul>
    </section>
  );
};

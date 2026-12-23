import { personalInfo } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap';

const facts = [
  { label: 'Experience', value: '2+ years hands-on, including a 6-month internship' },
  { label: 'Business projects', value: '9+' },
  { label: 'Core focus', value: 'Laravel & Core PHP development' },
  { label: 'Location', value: personalInfo.location },
];

export const About = () => {
  const scope = useReveal<HTMLElement>();

  // The statement lights up word by word as it is read down the page
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        SplitText.create('[data-fill]', {
          type: 'words',
          aria: 'none',
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.words, {
              opacity: 0.14,
              ease: 'none',
              stagger: 0.1,
              duration: 0.3,
              scrollTrigger: { trigger: '[data-fill]', start: 'top 80%', end: 'bottom 48%', scrub: true },
            }),
        });
      });
    },
    { scope },
  );

  return (
    <section id="about" ref={scope} className="wrap py-24 md:py-36">
      <h2 data-fill className="display text-ink text-[clamp(1.9rem,4.6vw,4.5rem)] leading-[1.1]!">
        Backend-focused developer with a passion for building <span className="text-accent">practical web solutions</span>.
      </h2>

      <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-2 lg:gap-24">
        <p data-rise className="text-lg leading-relaxed text-body">{personalInfo.aboutDetailed}</p>

        <dl>
          {facts.map((fact) => (
            <div key={fact.label} className="relative grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <span data-rule className="absolute inset-x-0 top-0 h-px bg-line" />
              <dt data-rise className="text-muted">{fact.label}</dt>
              <dd data-rise className="font-semibold text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

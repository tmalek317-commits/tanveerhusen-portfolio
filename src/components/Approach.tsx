import { useRef } from 'react';
import { developmentSteps } from '../data/portfolioData';
import { gsap, MOTION, PINNED, useGSAP } from '../lib/gsap';

/** A gold scene: pinned on wide screens, where scrolling rolls through the steps */
export const Approach = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        gsap.from(scope.current, {
          clipPath: 'inset(0% 7% 0% 7% round 4rem)',
          ease: 'none',
          scrollTrigger: { trigger: scope.current, start: 'top 95%', end: 'top top', scrub: true },
        });
      });

      mm.add(PINNED, () => {
        const steps = gsap.utils.toArray<HTMLElement>('[data-step]');
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 0.5 },
          scrollTrigger: {
            trigger: scope.current!.querySelector('[data-pin]'),
            pin: true,
            start: 'top top',
            end: () => `+=${steps.length * window.innerHeight * 0.55}`,
            scrub: 0.4,
          },
        });

        steps.forEach((step, i) => {
          const word = step.querySelector('[data-word]');
          const text = step.querySelector('[data-text]');
          if (i) {
            tl.from(word, { yPercent: 115 }, i - 0.5).from(text, { autoAlpha: 0, y: 30 }, i - 0.35);
          }
          if (i < steps.length - 1) {
            tl.to(word, { yPercent: -115 }, i + 0.5).to(text, { autoAlpha: 0, y: -30, duration: 0.3 }, i + 0.45);
          }
        });
        tl.fromTo('[data-progress]', { scaleX: 1 / steps.length }, { scaleX: 1, ease: 'none', duration: steps.length - 1 }, 0.25);
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} aria-labelledby="approach" className="bg-flood text-on-flood [clip-path:inset(0%_0%_0%_0%_round_0rem)]">
      <div data-pin className="wrap flex flex-col gap-12 py-24 flow:h-svh flow:justify-between flow:gap-0 flow:pb-12 flow:pt-24">
        <h2 id="approach" className="display text-[clamp(1.6rem,3vw,2.75rem)]">How I approach development</h2>

        <ol className="space-y-10 flow:relative flow:h-[46svh] flow:space-y-0">
          {developmentSteps.map((step) => (
            <li key={step.step} data-step className="flow:absolute flow:inset-0 flow:flex flow:flex-col flow:justify-end">
              <div className="overflow-clip pb-[0.03em]">
                <h3 data-word className="display pb-[0.16em] text-[clamp(2.2rem,min(12vw,26svh),13rem)] max-lg:text-[clamp(2.2rem,9vw,5rem)]">{step.title}</h3>
              </div>
              <p data-text className="mt-2 max-w-2xl text-lg font-medium leading-relaxed flow:text-xl">{step.description}</p>
            </li>
          ))}
        </ol>

        <div aria-hidden="true" className="hidden h-1 bg-on-flood/20 flow:block">
          <div data-progress className="h-full origin-left bg-on-flood" />
        </div>
      </div>
    </section>
  );
};

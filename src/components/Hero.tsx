import { useRef } from 'react';
import { ArrowDown, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap';
import { Magnetic } from './motion/Magnetic';
import { RequestFlow } from './motion/RequestFlow';

export const Hero = ({ play }: { play: boolean }) => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        if (!play) {
          gsap.set('h1, [data-intro]', { autoAlpha: 0 });
          return;
        }
        let played = false;
        SplitText.create('h1', {
          type: 'lines',
          mask: 'lines',
          linesClass: 'line',
          aria: 'none',
          autoSplit: true,
          onSplit: (split) => {
            if (played) return;
            played = true;
            return gsap.from(split.lines, { yPercent: 115, rotate: 3, transformOrigin: 'left top', duration: 1.3, ease: 'power4.out', stagger: 0.11, delay: 0.15 });
          },
        });
        gsap.from('[data-intro]', { y: 30, autoAlpha: 0, stagger: 0.09, delay: 0.75, clearProps: 'transform' });
        gsap.to('[data-drift]', {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      });
    },
    { scope, dependencies: [play], revertOnUpdate: true },
  );

  return (
    <section id="home" ref={scope} className="relative flex min-h-svh flex-col overflow-clip">
      <RequestFlow play={play} />

      <div data-drift className="wrap relative flex flex-1 flex-col justify-between gap-10 pb-8 pt-28 lg:pb-10 lg:pt-[max(6.5rem,15svh)]">
        <h1 className="display text-ink text-[clamp(2.75rem,min(7.6vw,15.5svh),9rem)] max-lg:text-[clamp(2.75rem,10.5vw,6rem)] max-sm:[font-stretch:100%]">
          Building reliable <br className="hidden lg:block" />
          web applications <br className="hidden lg:block" />
          with <span className="text-accent lg:whitespace-nowrap">Laravel & PHP.</span>
        </h1>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-3">
            <p data-intro className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-bold text-ink">
              {personalInfo.title}
              <span className="flex items-center gap-2 font-semibold text-ok">
                <span className="size-2 rounded-full bg-ok" />
                {personalInfo.status}
              </span>
            </p>
            <p data-intro className="text-base leading-relaxed text-body md:text-lg">{personalInfo.subHeadline}</p>
          </div>

          <div data-intro className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="btn btn-primary">
                View featured projects
                <ArrowDown className="size-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/Tanveerhusen-Malek-Resume.pdf"
                download="Tanveerhusen_Malek_Resume.pdf"
                className="btn btn-secondary"
              >
                <FileText className="size-4 text-accent" />
                Download resume
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
};

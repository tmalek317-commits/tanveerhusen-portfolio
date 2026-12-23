import { useRef } from 'react';
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../../lib/gsap';

/** Endless line of text that follows the scroll direction and speed */
export const Marquee = ({ text }: { text: string }) => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const loop = gsap.to('[data-track]', { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
        loop.totalTime(loop.duration() * 100); // room to run backwards
        let idle: gsap.core.Tween | undefined;

        ScrollTrigger.create({
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => loop.paused(!self.isActive),
          onUpdate: (self) => {
            const boost = Math.min(Math.abs(self.getVelocity()) / 400, 5);
            idle?.kill();
            loop.timeScale(self.direction * (1 + boost));
            idle = gsap.to(loop, { timeScale: self.direction, duration: 1.2 });
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-line py-6 md:py-9">
      <div data-track className="display flex w-max text-[clamp(3rem,9vw,8.5rem)] text-ink">
        {[0, 1].map((copy) => (
          <span key={copy} className="flex shrink-0 items-center">
            {[0, 1].map((n) => (
              <span key={n} className="flex items-center whitespace-nowrap">
                {text}
                <span className="mx-[0.35em] inline-block h-[0.09em] w-[0.9em] bg-accent" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
};

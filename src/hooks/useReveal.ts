import { useRef } from 'react';
import { gsap, MOTION, ScrollTrigger, SplitText, useGSAP } from '../lib/gsap';

/**
 * Shared scroll reveals for one section. Attach the returned ref, then mark:
 *   data-lines  headings that rise line by line from behind a mask
 *   data-rise   blocks that fade up, staggered when they enter together
 *   data-rule   divider lines that draw from the left
 */
export function useReveal<T extends HTMLElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const all = gsap.utils.selector(scope);

        all('[data-lines]').forEach((el) => {
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'line',
            aria: 'none',
            autoSplit: true,
            onSplit: (split) =>
              gsap.from(split.lines, {
                yPercent: 110,
                duration: 1.1,
                ease: 'power4.out',
                stagger: 0.09,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
              }),
          });
        });

        const rise = all('[data-rise]');
        if (rise.length) {
          gsap.set(rise, { y: 36, autoAlpha: 0 });
          ScrollTrigger.batch(rise, {
            start: 'top 90%',
            once: true,
            onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, stagger: 0.07, clearProps: 'transform' }),
          });
        }

        all('[data-rule]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left',
            duration: 1.3,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: el, start: 'top 94%', once: true },
          });
        });
      });
    },
    { scope },
  );

  return scope;
}

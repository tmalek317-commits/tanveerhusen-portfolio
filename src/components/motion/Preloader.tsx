import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { lockScroll } from '../../lib/scroll';

const WORDS = ['Core PHP', 'Laravel', 'Symfony', 'CodeIgniter', 'MySQL', 'REST APIs', 'Tanveerhusen Malek'];

interface PreloaderProps {
  onReveal: () => void;
  onDone: () => void;
}

/** Runs through the stack, then lifts away like a curtain. Once per visit. */
export const Preloader = ({ onReveal, onDone }: PreloaderProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => lockScroll(), []);

  useGSAP(
    () => {
      const tl = gsap.timeline({ onComplete: onDone });
      const words = gsap.utils.toArray<HTMLElement>('[data-word]');
      gsap.set(words, { autoAlpha: 0 });

      tl.fromTo('[data-bar]', { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0);
      words.forEach((word, i) => {
        const last = i === words.length - 1;
        const at = 0.1 + i * 0.17;
        tl.set(word, { autoAlpha: 1 }, at);
        if (last) tl.from(word, { yPercent: 40, duration: 0.5 }, at);
        else tl.set(word, { autoAlpha: 0 }, at + 0.17);
      });
      tl.add(onReveal, 1.75)
        .to(words, { y: -60, opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.6)
        .to(ref.current, { clipPath: 'ellipse(130% 0% at 50% 0%)', duration: 0.95, ease: 'power4.inOut' }, 1.65);
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center bg-flood text-on-flood"
      style={{ clipPath: 'ellipse(130% 145% at 50% 0%)' }}
    >
      <div className="display grid text-center text-[clamp(2rem,6vw,5rem)]">
        {WORDS.map((word) => (
          <span key={word} data-word className="invisible [grid-area:1/1]">{word}</span>
        ))}
      </div>
      <div data-bar className="absolute inset-x-0 bottom-0 h-1.5 origin-left bg-on-flood" />
    </div>
  );
};

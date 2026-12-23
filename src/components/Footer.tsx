import { useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { gsap, MOTION, POINTER, SplitText, useGSAP } from '../lib/gsap';
import { Magnetic } from './motion/Magnetic';

const links = [
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'work' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

export const Footer = () => {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const name = scope.current!.querySelector<HTMLElement>('[data-name]')!;
      const split = SplitText.create(name, { type: 'words,chars', aria: 'none' });
      const mm = gsap.matchMedia();

      mm.add(MOTION, () => {
        gsap.from(split.chars, {
          yPercent: 105,
          ease: 'none',
          stagger: 0.04,
          scrollTrigger: { trigger: name, start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
        });
      });

      // Letters widen as the pointer passes, using the font's own width axis
      mm.add(POINTER, () => {
        const chars = split.chars as HTMLElement[];
        const setters = chars.map((char) => gsap.quickTo(char, '--w', { duration: 0.5 }));
        const move = (e: PointerEvent) =>
          chars.forEach((char, i) => {
            const box = char.getBoundingClientRect();
            const near = 1 - Math.min(Math.abs(e.clientX - box.left - box.width / 2) / 240, 1);
            setters[i](90 + near * 35);
          });
        const leave = () => setters.forEach((set) => set(90));
        gsap.set(chars, { '--w': 90 });
        name.addEventListener('pointermove', move);
        name.addEventListener('pointerleave', leave);
        return () => {
          name.removeEventListener('pointermove', move);
          name.removeEventListener('pointerleave', leave);
        };
      });

      return () => split.revert();
    },
    { scope },
  );

  return (
    <footer ref={scope} className="overflow-clip border-t border-line bg-page pt-14">
      <div className="wrap flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <p className="max-w-sm leading-relaxed text-body">
          Laravel and PHP developer based in {personalInfo.location}, open to full-time roles and business projects.
        </p>

        <nav aria-label="Footer" className="flex max-w-sm flex-wrap gap-x-7 gap-y-1">
          {links.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="py-1.5 font-semibold text-ink transition-colors hover:text-accent">{link.name}</a>
          ))}
        </nav>

        <div className="flex items-center gap-6 font-semibold text-ink">
          <a href={`mailto:${personalInfo.email}`} className="py-1.5 transition-colors hover:text-accent">Email</a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="py-1.5 transition-colors hover:text-accent">LinkedIn</a>
          <Magnetic>
            <a href="#home" aria-label="Back to top" className="round-btn">
              <ArrowUp className="size-5" />
            </a>
          </Magnetic>
        </div>
      </div>

      <p
        data-name
        className="display mt-16 whitespace-nowrap text-center text-[9.6vw] leading-[1.05]! text-accent max-sm:whitespace-normal max-sm:text-[15.5vw] [&_*]:[font-stretch:calc(var(--w,90)*1%)]"
      >
        {personalInfo.name}
      </p>

      <div className="wrap border-t border-line py-6 text-center text-sm text-muted">
        <p>© 2026 {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  );
};

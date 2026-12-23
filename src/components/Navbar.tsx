import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { canMove, gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap';
import { Magnetic } from './motion/Magnetic';
import { SiteMenu } from './SiteMenu';
import { ThemeToggle } from './ThemeToggle';

const quickLinks = [
  { name: 'Projects', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

/** Full header at the top of the page; only the round controls stay after that */
export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scope = useRef<HTMLElement>(null);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 120,
      end: 'max',
      onToggle: (self) => setScrolled(self.isActive || self.progress === 1),
    });
    return () => trigger.kill();
  }, []);

  // On phones and tablets the round controls cover content, so they step aside
  // while scrolling down and return on the way up, or when focused
  useGSAP(
    () => {
      gsap.matchMedia().add('(max-width: 1023.98px)', () => {
        const controls = scope.current!.querySelector<HTMLElement>('[data-controls]')!;
        let hidden = false;
        const hide = (next: boolean) => {
          if (next === hidden) return;
          hidden = next;
          gsap.to(controls, { y: next ? -96 : 0, duration: canMove() ? 0.35 : 0, overwrite: true });
        };
        const show = () => hide(false);
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => hide(self.scroll() > 160 && self.direction === 1 && !controls.matches(':focus-within')),
        });
        controls.addEventListener('focusin', show);
        return () => controls.removeEventListener('focusin', show);
      });
    },
    { scope },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.to('[data-top]', { y: scrolled ? -28 : 0, duration: 0.45, stagger: 0.03 });
      });
      gsap.to('[data-top]', { autoAlpha: scrolled ? 0 : 1, duration: 0.3 });
    },
    { scope, dependencies: [scrolled] },
  );

  return (
    <>
      <header ref={scope} className="pointer-events-none fixed inset-x-0 top-0 z-50 *:pointer-events-auto">
        <div className="wrap pointer-events-none! flex items-center justify-between py-5 *:pointer-events-auto">
          <a data-top href="#home" className="flex items-center gap-3" aria-label={`${personalInfo.name}, back to top`}>
            <span className="display grid size-12 place-items-center rounded-full bg-flood text-lg text-on-flood">{personalInfo.logoText}</span>
            <span className="hidden font-bold text-ink sm:block">{personalInfo.name}</span>
          </a>

          <div data-controls className="flex items-center gap-2.5">
            <nav aria-label="Main" className="mr-5 hidden gap-7 lg:flex">
              {quickLinks.map((link) => (
                <a key={link.name} data-top href={link.href} className="py-2 font-semibold text-ink transition-colors hover:text-accent">
                  {link.name}
                </a>
              ))}
            </nav>
            <ThemeToggle />
            <Magnetic>
              <button onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-haspopup="dialog" className="round-btn">
                <Menu className="size-5" />
              </button>
            </Magnetic>
          </div>
        </div>
      </header>
      {menuOpen && <SiteMenu onClosed={() => setMenuOpen(false)} />}
    </>
  );
};

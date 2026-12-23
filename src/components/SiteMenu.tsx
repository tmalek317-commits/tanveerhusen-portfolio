import { useRef, type MouseEvent } from 'react';
import { X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useModalDialog } from '../hooks/useModalDialog';
import { canMove, gsap, useGSAP } from '../lib/gsap';
import { scrollToSection } from '../lib/scroll';

const links = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Projects', id: 'work' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

/** Full-screen gold menu that opens as a circle from the menu button */
export const SiteMenu = ({ onClosed }: { onClosed: () => void }) => {
  const timeline = useRef<gsap.core.Timeline>(null);

  const close = (then?: () => void) => {
    const finish = () => {
      onClosed();
      if (then) requestAnimationFrame(then); // after the dialog has released the scroll
    };
    const tl = timeline.current;
    if (!tl || !canMove()) return finish();
    tl.timeScale(1.7).eventCallback('onReverseComplete', finish).reverse();
  };

  const dialog = useModalDialog(true, () => close());

  useGSAP(
    () => {
      if (!canMove()) return;
      timeline.current = gsap
        .timeline()
        .fromTo(dialog.current, { clipPath: 'circle(0% at calc(100% - 4rem) 2.75rem)' }, { clipPath: 'circle(150% at calc(100% - 4rem) 2.75rem)', duration: 0.9, ease: 'power3.inOut' })
        .from('[data-link]', { yPercent: 110, stagger: 0.05, duration: 0.7 }, 0.35)
        .from('[data-aside]', { autoAlpha: 0, y: 20, stagger: 0.06, duration: 0.5 }, 0.6);
    },
    { scope: dialog },
  );

  const go = (e: MouseEvent, id: string) => {
    e.preventDefault();
    close(() => scrollToSection(id));
  };

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      tabIndex={-1}
      data-lenis-prevent
      className="fixed inset-0 z-[60] overflow-y-auto bg-flood text-on-flood focus:outline-none [&_:focus-visible]:outline-on-flood"
    >
      <div className="wrap flex min-h-full flex-col justify-between gap-8 py-5">
        <div className="flex justify-end">
          <button onClick={() => close()} aria-label="Close menu" className="grid size-12 cursor-pointer place-items-center rounded-full bg-on-flood text-flood transition-transform duration-300 hover:rotate-90">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <nav aria-label="All sections">
            <ul className="group/nav">
              {links.map((link) => (
                <li key={link.id} className="overflow-clip pb-[0.05em]">
                  <a
                    data-link
                    href={`#${link.id}`}
                    onClick={(e) => go(e, link.id)}
                    className="display inline-block text-[clamp(2.3rem,min(8vw,10.2svh),6.5rem)] transition-opacity duration-300 group-hover/nav:opacity-35 hover:opacity-100!"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-2 pb-4 text-lg font-semibold lg:text-right">
            <p data-aside>{personalInfo.status}</p>
            <p data-aside><a className="underline-offset-4 hover:underline" href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></p>
            <p data-aside><a className="underline-offset-4 hover:underline" href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
          </div>
        </div>
      </div>
    </div>
  );
};

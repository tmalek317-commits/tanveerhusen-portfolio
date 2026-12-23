import Lenis from 'lenis';
import { canMove, gsap, ScrollTrigger } from './gsap';

let lenis: Lenis | null = null;
let locks = 0;

/** Smooth scrolling driven by GSAP's clock, so ScrollTrigger stays in sync */
export function startSmoothScroll() {
  if (!canMove()) return () => {};

  const instance = new Lenis({ lerp: 0.11 });
  const tick = (time: number) => instance.raf(time * 1000);
  lenis = instance;
  if (locks) instance.stop();
  instance.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    lenis = null;
  };
}

/** Hold the page still while a dialog, the menu or the intro is open */
export function lockScroll() {
  locks += 1;
  lenis?.stop();
  document.documentElement.classList.add('scroll-locked');

  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks -= 1;
    if (locks) return;
    document.documentElement.classList.remove('scroll-locked');
    lenis?.start();
  };
}

export function scrollToSection(id: string, instant = false) {
  const target = document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, instant ? { immediate: true, force: true } : { duration: 1.4 });
  else target.scrollIntoView();

  // Keyboard and screen reader users continue from the section they jumped to
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

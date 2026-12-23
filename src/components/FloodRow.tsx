import type { PointerEvent, ReactNode } from 'react';
import { canMove, gsap } from '../lib/gsap';

/** Full-width list row that floods with gold from the edge the pointer crosses */
export const FloodRow = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  const flood = (e: PointerEvent<HTMLLIElement>, show: boolean) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const fromTop = e.clientY < box.top + box.height / 2;
    gsap.to(e.currentTarget.querySelector('[data-flood]'), {
      scaleY: show ? 1 : 0,
      transformOrigin: fromTop ? 'top' : 'bottom',
      duration: canMove() ? 0.45 : 0,
      overwrite: true,
    });
  };

  return (
    <li
      onPointerEnter={(e) => flood(e, true)}
      onPointerLeave={(e) => flood(e, false)}
      className="group/row relative isolate"
    >
      <span data-rule className="absolute inset-x-0 top-0 h-px bg-line" />
      <span data-flood aria-hidden="true" className="absolute inset-0 -z-10 scale-y-0 bg-flood" />
      <div data-rise className={`wrap ${className}`}>{children}</div>
    </li>
  );
};

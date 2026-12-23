import { useRef } from 'react';
import { gsap, POINTER, useGSAP } from '../../lib/gsap';

/**
 * A gold dot that trails the normal pointer. It grows over links and shows a
 * label over anything with data-cursor. The real cursor always stays visible.
 */
export const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(POINTER, () => {
      const el = ref.current!;
      const label = el.querySelector('span')!;
      const x = gsap.quickTo(el, 'x', { duration: 0.45 });
      const y = gsap.quickTo(el, 'y', { duration: 0.45 });
      gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
      let state = '';

      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
        const target = e.target as Element;
        const text = target.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
        const next = text || (target.closest('a, button') ? 'link' : 'idle');
        if (next === state) return;
        state = next;
        label.textContent = text;
        gsap.to(el, { scale: text ? 1 : next === 'link' ? 0.8 : 0.13, opacity: next === 'link' ? 0.16 : 1, duration: 0.35, overwrite: 'auto' });
        gsap.to(label, { opacity: text ? 1 : 0, duration: 0.2 });
      };
      const leave = () => {
        state = '';
        gsap.to(el, { scale: 0, duration: 0.3, overwrite: 'auto' });
      };

      window.addEventListener('pointermove', move);
      document.documentElement.addEventListener('pointerleave', leave);
      return () => {
        window.removeEventListener('pointermove', move);
        document.documentElement.removeEventListener('pointerleave', leave);
      };
    });
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] grid size-20 scale-0 place-items-center rounded-full bg-flood text-sm font-bold text-on-flood"
    >
      <span className="opacity-0" />
    </div>
  );
};

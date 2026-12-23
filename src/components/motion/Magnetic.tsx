import { useRef, type ReactNode } from 'react';
import { gsap, POINTER, useGSAP } from '../../lib/gsap';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/** Pulls its content towards the pointer and springs it back on leave */
export const Magnetic = ({ children, className = '', strength = 0.35 }: MagneticProps) => {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(POINTER, () => {
      const el = ref.current!;
      const move = (e: PointerEvent) => {
        const box = el.getBoundingClientRect();
        gsap.to(el.firstElementChild, {
          x: (e.clientX - box.left - box.width / 2) * strength,
          y: (e.clientY - box.top - box.height / 2) * strength,
          duration: 0.5,
          overwrite: 'auto',
        });
      };
      const leave = () =>
        gsap.to(el.firstElementChild, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });

      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
  }, []);

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  );
};

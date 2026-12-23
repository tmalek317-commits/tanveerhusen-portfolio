import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

/** Visitors who have not asked their device to reduce motion */
export const MOTION = '(prefers-reduced-motion: no-preference)';

/** Pinned scenes. Keep in step with the `flow` variant in index.css */
export const PINNED = '(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)';

/** Mouse-driven effects */
export const POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export const canMove = () => window.matchMedia(MOTION).matches;

export { gsap, ScrollTrigger, SplitText, useGSAP };

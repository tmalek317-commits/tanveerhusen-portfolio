import { useRef } from 'react';
import { gsap, MOTION, POINTER, ScrollTrigger, useGSAP } from '../../lib/gsap';

interface Packet {
  lane: number;
  t: number;
  speed: number;
}

type Point = [number, number];

const bezier = (p: Point[], t: number): Point => {
  const u = 1 - t;
  const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return [
    w[0] * p[0][0] + w[1] * p[1][0] + w[2] * p[2][0] + w[3] * p[3][0],
    w[0] * p[0][1] + w[1] * p[1][1] + w[2] * p[2][1] + w[3] * p[3][1],
  ];
};

/**
 * Hero backdrop: requests stream in on many lines, meet in one core and leave
 * as responses. The lines fan out on load and gather into one as you scroll on.
 */
export const RequestFlow = ({ play }: { play: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const canvas = ref.current!;
      const ctx = canvas.getContext('2d')!;
      const view = { fan: 0, gather: 1, dx: 0, dy: 0 };
      let w = 0, h = 0, lanes = 0;
      let colors = { line: '', ink: '', gold: '', page: '' };
      let packets: Packet[] = [];

      const readColors = () => {
        const css = getComputedStyle(document.documentElement);
        const get = (name: string) => css.getPropertyValue(name).trim();
        colors = { line: get('--control'), ink: get('--muted'), gold: get('--accent'), page: get('--page') };
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio, 2);
        w = canvas.clientWidth;
        h = canvas.clientHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        lanes = w < 768 ? 9 : 17;
        packets = Array.from({ length: lanes * 2 }, (_, i) => ({
          lane: i % lanes,
          t: gsap.utils.random(0, 2),
          speed: gsap.utils.random(0.1, 0.24),
        }));
      };

      const draw = (_time = 0, delta = 0) => {
        const spread = view.fan * view.gather;
        const core: Point = w < 768 ? [w * 0.44, 40] : [w * 0.8 + view.dx, h * 0.38 + view.dy];
        const side = (i: number, out: boolean): Point[] => {
          const k = lanes > 1 ? i / (lanes - 1) - 0.5 : 0;
          const y = core[1] + k * h * 1.5 * spread;
          return out
            ? [core, [core[0] + w * 0.08, core[1]], [w * 0.93, y], [w + 10, y]]
            : [[-10, y], [w * 0.38, y], [core[0] - w * 0.2, core[1]], core];
        };

        ctx.clearRect(0, 0, w, h);
        ctx.lineWidth = 1;
        for (const out of [false, true]) {
          ctx.strokeStyle = out ? colors.gold : colors.line;
          ctx.globalAlpha = (out ? 0.4 : 0.38) * Math.min(1, view.fan * 2);
          for (let i = 0; i < lanes; i++) {
            const [a, b, c, d] = side(i, out);
            ctx.beginPath();
            ctx.moveTo(...a);
            ctx.bezierCurveTo(...b, ...c, ...d);
            ctx.stroke();
          }
        }

        // Each packet runs 0 to 1 on the way in and 1 to 2 on the way out
        for (const p of packets) {
          p.t = (p.t + (p.speed * delta) / 1000 * (p.t > 1 ? 2.6 : 1)) % 2;
          const out = p.t > 1;
          const [x, y] = bezier(side(p.lane, out), out ? p.t - 1 : p.t);
          ctx.globalAlpha = view.fan;
          ctx.fillStyle = out ? colors.gold : colors.ink;
          ctx.beginPath();
          ctx.arc(x, y, out ? 2.6 : 1.8, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = view.fan;
        ctx.fillStyle = colors.page;
        ctx.strokeStyle = colors.gold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(...core, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = colors.gold;
        ctx.beginPath();
        ctx.arc(...core, 6, 0, Math.PI * 2);
        ctx.fill();
      };

      readColors();
      resize();
      const sizer = new ResizeObserver(() => { resize(); draw(); });
      sizer.observe(canvas);
      const themer = new MutationObserver(() => { readColors(); draw(); });
      themer.observe(document.documentElement, { attributeFilter: ['data-theme'] });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        view.fan = 1;
        draw();
      });
      mm.add(MOTION, () => {
        if (!play) return;
        gsap.fromTo(view, { fan: 0 }, { fan: 1, duration: 2.2, ease: 'power3.inOut' });
        gsap.fromTo(view, { gather: 1 }, {
          gather: 0,
          ease: 'none',
          scrollTrigger: { trigger: canvas, start: 'top top', end: 'bottom 15%', scrub: true },
        });
        // Only draw while the hero is on screen
        ScrollTrigger.create({
          trigger: canvas,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? gsap.ticker.add(draw) : gsap.ticker.remove(draw)),
        });
        gsap.ticker.add(draw);
        return () => gsap.ticker.remove(draw);
      });
      mm.add(POINTER, () => {
        const dx = gsap.quickTo(view, 'dx', { duration: 1.2 });
        const dy = gsap.quickTo(view, 'dy', { duration: 1.2 });
        const move = (e: PointerEvent) => {
          dx((e.clientX / window.innerWidth - 0.5) * 70);
          dy((e.clientY / window.innerHeight - 0.5) * 70);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
      });

      return () => {
        sizer.disconnect();
        themer.disconnect();
      };
    },
    { dependencies: [play], revertOnUpdate: true },
  );

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />;
};

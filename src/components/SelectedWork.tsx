import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '../data/portfolioData';
import type { Project } from '../types';
import { gsap, MOTION, PINNED, ScrollTrigger, useGSAP } from '../lib/gsap';
import { Magnetic } from './motion/Magnetic';
import { ProjectModal } from './ProjectModal';

/**
 * One request line runs through every project. On wide screens the section is
 * pinned and the line travels sideways; elsewhere it runs down each project.
 */
export const SelectedWork = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const nodes = gsap.utils.toArray<HTMLElement>('[data-node]');
      const light = (node: HTMLElement, on: boolean) => node.toggleAttribute('data-on', on);

      mm.add(PINNED, () => {
        const track = scope.current!.querySelector<HTMLElement>('[data-track]')!;
        const fill = track.querySelector<HTMLElement>('[data-fill-x]')!;
        const packet = track.querySelector<HTMLElement>('[data-packet]')!;
        let distance = 0, start = 0, width = 0;
        let centers: number[] = [];

        const measure = () => {
          width = track.scrollWidth;
          distance = width - window.innerWidth;
          start = window.innerWidth * 0.3;
          const left = track.getBoundingClientRect().left;
          centers = nodes.map((n) => {
            const box = n.firstElementChild!.getBoundingClientRect();
            return box.left - left + box.width / 2;
          });
        };
        // The head of the line moves a little faster than the page
        const place = (progress: number) => {
          const head = start + progress * (width - start);
          gsap.set(fill, { scaleX: head / width });
          gsap.set(packet, { x: head });
          nodes.forEach((n, i) => light(n, centers[i] <= head));
        };

        measure();
        const slide = gsap.to(track, {
          x: () => -distance,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current!.querySelector('[data-pin]'),
            pin: true,
            start: 'top top',
            end: () => `+=${distance}`,
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: measure,
            onRefresh: (self) => place(self.progress),
            onUpdate: (self) => place(self.progress),
          },
        });
        place(0);

        gsap.utils.toArray<HTMLElement>('[data-name]').forEach((name) => {
          gsap.from(name, {
            xPercent: 9,
            ease: 'none',
            scrollTrigger: { trigger: name.closest('article'), containerAnimation: slide, start: 'left right', end: 'left 10%', scrub: true },
          });
        });
        // Each cover is uncovered from the left as its project slides in
        gsap.utils.toArray<HTMLElement>('[data-cover]').forEach((cover) => {
          const scrollTrigger = { trigger: cover, containerAnimation: slide, start: 'left 95%', end: 'left 45%', scrub: true };
          gsap.fromTo(cover, { clipPath: 'inset(0% 100% 0% 0% round 1rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1rem)', ease: 'none', scrollTrigger });
          gsap.from(cover.querySelector('img'), { scale: 1.18, ease: 'none', scrollTrigger: { ...scrollTrigger } });
        });
        // Tabbing to a project that is off to the side scrolls it into view
        const onFocus = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          const article = target.closest('article');
          if (!article || !target.matches(':focus-visible')) return;
          const trigger = slide.scrollTrigger!;
          window.scrollTo(0, trigger.start + Math.min(article.offsetLeft - 56, distance));
        };
        track.addEventListener('focusin', onFocus);
        return () => {
          track.removeEventListener('focusin', onFocus);
          nodes.forEach((n) => light(n, false));
        };
      });

      mm.add(`${MOTION} and (max-width: 1023.98px), ${MOTION} and (max-height: 599.98px)`, () => {
        gsap.utils.toArray<HTMLElement>('article').forEach((article) => {
          const cover = article.querySelector('[data-cover]')!;
          const reveal = gsap.timeline({ scrollTrigger: { trigger: cover, start: 'top 85%', once: true }, defaults: { duration: 1.2, ease: 'power4.inOut' } });
          reveal
            .fromTo(cover, { clipPath: 'inset(0% 0% 100% 0% round 1rem)' }, { clipPath: 'inset(0% 0% 0% 0% round 1rem)' })
            .from(cover.querySelector('img'), { scale: 1.18 }, 0);

          const list = article.querySelector('ol')!;
          gsap.from(article.querySelector('[data-fill-y]'), {
            scaleY: 0,
            ease: 'none',
            scrollTrigger: { trigger: list, start: 'top 75%', end: 'bottom 65%', scrub: true },
          });
          article.querySelectorAll<HTMLElement>('[data-node]').forEach((node) => {
            ScrollTrigger.create({ trigger: node, start: 'top 71%', onToggle: (self) => light(node, self.isActive || self.progress === 1), end: 'max' });
          });
        });
      });

      mm.add('(prefers-reduced-motion: reduce)', () => nodes.forEach((n) => light(n, true)));
    },
    { scope },
  );

  return (
    <section id="work" ref={scope} className="border-t border-line bg-surface">
      <div data-pin className="overflow-clip flow:h-svh">
        <div data-track className="relative flex flex-col gap-11 px-5 py-20 sm:px-8 flow:h-full flow:w-max flow:flex-row flow:gap-0 flow:p-0">

          <header className="flow:flex flow:h-full flow:w-[46vw] flow:flex-col flow:justify-center flow:pb-[22svh] flow:pl-14 flow:pt-20">
            <h2 className="title">Featured projects</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-body">
              Real-world applications and business solutions I've contributed to. Follow a request through each one.
            </p>
          </header>

          {featuredProjects.map((project) => (
            <article key={project.id} className="relative border-t border-line pt-11 flow:h-full flow:w-[92vw] flow:border-t-0 flow:pt-[max(5rem,11svh)]">
              <div className="flow:pr-[10vw]">
                <div className="flow:flex flow:items-baseline flow:gap-8">
                  <h3 data-name className="display text-ink text-[clamp(2.8rem,min(7vw,13svh),8rem)] max-sm:text-[min(2.6rem,11.2vw)]">
                    <button
                      onClick={() => setSelectedProject(project)}
                      data-cursor="Open"
                      className="cursor-pointer whitespace-nowrap text-left transition-colors duration-300 hover:text-accent"
                    >
                      {project.name}
                    </button>
                  </h3>
                  <p className="mt-3 text-lg font-semibold text-accent">{project.category}</p>
                </div>

                <div className="mt-6 grid gap-6 flow:mt-[2.5svh] flow:grid-cols-[auto_minmax(0,1fr)] flow:items-center flow:gap-10">
                {/* Shortcut for the mouse; the name and View details do the same for the keyboard */}
                <button
                  data-cover
                  tabIndex={-1}
                  onClick={() => setSelectedProject(project)}
                  data-cursor="Open"
                  className="block cursor-pointer overflow-hidden rounded-2xl border border-line max-w-3xl flow:w-[min(50vw,88svh,100vw-37rem)] flow:max-w-none"
                >
                  <img
                    src={project.cover.src}
                    width={project.cover.width}
                    height={project.cover.height}
                    alt={project.cover.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </button>

                <div className="space-y-4">
                  <p className="text-lg leading-relaxed text-body flow:text-[clamp(1rem,1.3vw,1.25rem)]">{project.contribution}</p>
                  <p className="text-muted">{project.technology.join(', ')}</p>
                  <Magnetic>
                    <button
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View details of ${project.name}`}
                      className="btn btn-secondary"
                    >
                      View details
                      <ArrowUpRight className="size-4 text-accent" />
                    </button>
                  </Magnetic>
                </div>
                </div>
              </div>

              <div className="relative mt-8 flow:absolute flow:inset-x-0 flow:bottom-0 flow:mt-0 flow:h-[25svh] flow:pr-[8vw]">
                <span className="absolute bottom-3 left-[7px] top-3 w-0.5 bg-line flow:hidden" />
                <span data-fill-y className="absolute bottom-3 left-[7px] top-3 w-0.5 origin-top bg-accent flow:hidden" />
                <ol aria-label={`${project.name} workflow`} className="space-y-4 flow:flex flow:space-y-0">
                  {project.workflow.map((step) => (
                    <li key={step} data-node className="group flex items-center gap-5 flow:block flow:flex-1">
                      <span className="relative z-10 block size-4 shrink-0 rounded-full border-2 border-control bg-surface transition-all duration-300 group-data-on:scale-125 group-data-on:border-accent group-data-on:bg-accent flow:-mt-2" />
                      <span className="font-semibold text-muted transition-colors duration-300 group-data-on:text-ink flow:mt-4 flow:block flow:pr-3">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          ))}

          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[25svh] hidden h-0.5 bg-line flow:block">
            <div data-fill-x className="h-full origin-left bg-accent" />
            <div data-packet className="absolute -left-2.5 top-1/2 z-20 -mt-2.5 size-5 rounded-full bg-accent ring-8 ring-accent/20" />
          </div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};

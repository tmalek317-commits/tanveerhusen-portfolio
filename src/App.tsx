import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SelectedWork } from './components/SelectedWork';
import { AdditionalWork } from './components/AdditionalWork';
import { WhatIDo } from './components/WhatIDo';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Approach } from './components/Approach';
import { EducationCert } from './components/EducationCert';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Cursor } from './components/motion/Cursor';
import { Marquee } from './components/motion/Marquee';
import { Preloader } from './components/motion/Preloader';
import { canMove, ScrollTrigger } from './lib/gsap';
import { scrollToSection, startSmoothScroll } from './lib/scroll';
import { personalInfo } from './data/portfolioData';

const INTRO_KEY = 'intro-seen';

const shouldPlayIntro = () => {
  try {
    return canMove() && !location.hash && !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false;
  }
};

export function App() {
  const [intro, setIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!intro);

  useEffect(startSmoothScroll, []);

  // Text widths change when the web fonts arrive, which moves every trigger
  useEffect(() => {
    let cancelled = false;
    const settle = async () => {
      if (document.readyState !== 'complete') {
        await new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));
      }
      await document.fonts.ready;
      // ScrollTrigger does its own refresh after load, so wait for that to pass
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (cancelled) return;
      ScrollTrigger.refresh();
      if (location.hash) scrollToSection(location.hash.slice(1), true);
    };
    settle();
    return () => {
      cancelled = true;
    };
  }, []);

  // Every in-page link on the site goes through the same smooth scroll
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || e.defaultPrevented) return;
      e.preventDefault();
      scrollToSection(link.hash.slice(1));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const reveal = useCallback(() => setReady(true), []);
  const finish = useCallback(() => {
    setIntro(false);
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      // Storage can be blocked; the intro then plays on every load
    }
  }, []);

  return (
    <>
      {intro && <Preloader onReveal={reveal} onDone={finish} />}
      <Cursor />
      <Navbar />
      <main>
        <Hero play={ready} />
        <Marquee text={personalInfo.name} />
        <About />
        <SelectedWork />
        <AdditionalWork />
        <WhatIDo />
        <Skills />
        <Experience />
        <Approach />
        <EducationCert />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { canMove } from '../lib/gsap';

type Theme = 'dark' | 'light';

// The starting theme is set by the inline script in index.html, before first paint
const currentTheme = (): Theme =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const apply = () => { root.dataset.theme = next; };
    const box = e.currentTarget.getBoundingClientRect();
    const at = `${box.left + box.width / 2}px ${box.top + box.height / 2}px`;

    if (document.startViewTransition && canMove()) {
      document.startViewTransition(apply).ready.then(
        () => root.animate(
          { clipPath: [`circle(0 at ${at})`, `circle(150% at ${at})`] },
          { duration: 800, easing: 'cubic-bezier(0.76, 0, 0.24, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
        () => {}, // the browser skipped the effect; the theme still changed
      );
    } else {
      apply();
    }
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked; the switch still works for this visit
    }
    setTheme(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="round-btn"
    >
      {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};

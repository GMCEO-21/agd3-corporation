import { useEffect, useRef, useState } from 'react';

export interface ScrollNav {
  /** Header should be visible (scrolled up past the hero) */
  barShown: boolean;
  /** Scrolled past the hero */
  past: boolean;
  /** Page scroll progress, 0–1 */
  progress: number;
  /** Section id currently under the header */
  active: string;
}

const scrollY = () =>
  Math.max(0, window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0);

/**
 * Sticky-header logic. Uses an accumulator instead of comparing single scroll
 * events so iPad/iOS Safari (which fires few, large scroll events and
 * rubber-bands) still shows the bar on scroll up.
 */
export function useScrollNav(menuOpen: boolean, closeMenu: () => void, path: string): ScrollNav {
  const [state, setState] = useState<ScrollNav>({ barShown: false, past: false, progress: 0, active: '' });
  const menuRef = useRef(menuOpen);
  menuRef.current = menuOpen;
  const closeRef = useRef(closeMenu);
  closeRef.current = closeMenu;

  useEffect(() => {
    let lastY = scrollY();
    let acc = 0;
    let raf = 0;
    let shown = false;

    const update = () => {
      raf = 0;
      const de = document.documentElement;
      const max = Math.max(1, Math.max(de.scrollHeight, document.body.scrollHeight) - window.innerHeight);
      const y = Math.min(scrollY(), max);
      const hero = document.getElementById('top');
      const past = y > (hero ? hero.offsetHeight - 80 : 600);
      const d = y - lastY;
      lastY = y;
      if ((d < 0 && acc > 0) || (d > 0 && acc < 0)) acc = 0;
      acc += d;

      if (!past) {
        if (menuRef.current) closeRef.current();
        shown = false;
        acc = 0;
      } else if (acc < -4) shown = true;
      else if (acc > 8 && !menuRef.current && y < max - 2) shown = false;

      let active = '';
      document.querySelectorAll<HTMLElement>('main section[id]').forEach((el) => {
        const id = el.id;
        if (el && el.getBoundingClientRect().top <= 140) active = id;
      });

      setState({ barShown: shown, past, progress: Math.min(1, y / max), active });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const opts = { passive: true } as const;
    window.addEventListener('scroll', onScroll, opts);
    document.addEventListener('scroll', onScroll, opts);
    window.addEventListener('touchmove', onScroll, opts);
    window.addEventListener('resize', onScroll);
    window.addEventListener('orientationchange', onScroll);
    update();
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchmove', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('orientationchange', onScroll);
    };
  }, [path]);

  return state;
}

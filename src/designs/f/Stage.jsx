import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { createField, toneOf } from './field';

const VIEW = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/services/training-xalc2': 'training',
  '/services/coaching-npxcw': 'care',
  '/join': 'join',
};

// One 3D field behind every page. It reads the scroll position from the [data-scene] sections.
export default function Stage() {
  const { pathname } = useLocation();
  const canvas = useRef(null);
  const world = useRef(null);
  const view = VIEW[pathname];

  useEffect(() => {
    try {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      world.current = createField(canvas.current, { still });
    } catch {
      canvas.current.hidden = true; // No WebGL: the page's plain background colour shows instead.
    }
    return () => {
      world.current?.dispose();
      world.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.view = view || 'plain';
    const w = world.current || { setPaused() {}, setView() {}, setProgress() {} };
    w.setPaused(!view);
    if (!view) {
      document.documentElement.dataset.tone = 'light';
      return undefined;
    }
    w.setView(view);
    const update = () => {
      const tops = [...document.querySelectorAll('[data-scene]')].map(
        (el) => el.getBoundingClientRect().top + window.scrollY
      );
      const y = window.scrollY + window.innerHeight * 0.12;
      let p = 0;
      for (let i = 0; i < tops.length - 1; i++) {
        const start = tops[i + 1] - window.innerHeight * 0.95;
        const t = (y - start) / (tops[i + 1] - start);
        if (t > 0) p = i + Math.min(1, t);
      }
      w.setProgress(p);
      // Words, header and rules switch between dark and light with the field behind them.
      const tone = toneOf(view, Math.round(p));
      document.documentElement.dataset.tone = tone.ink ? 'dark' : 'light';
      document.documentElement.style.setProperty('--stage', tone.ground);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [view]);

  return <canvas ref={canvas} className="stage" aria-hidden="true" />;
}

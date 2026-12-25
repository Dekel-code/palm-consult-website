import { useEffect, useRef } from 'react';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Gives every [data-panel] a --p variable (0 when it enters the screen, 1 when it leaves),
// and turns a .reel into a sideways mural on wide screens.
export function useMural() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const reel = el.querySelector('.reel');
    const track = el.querySelector('.track');
    const still = calm();
    let raf = 0;
    let shown = null;
    let wide = false;

    const measure = () => {
      wide = Boolean(reel) && window.innerWidth > 900 && window.innerHeight > 520;
      if (reel) {
        reel.classList.toggle('is-wide', wide);
        reel.style.height = wide ? `${track.scrollWidth - window.innerWidth + window.innerHeight}px` : '';
        if (!wide) track.style.transform = '';
      }
      shown = null;
      queue();
    };

    const paint = () => {
      raf = 0;
      if (wide) {
        const max = track.scrollWidth - window.innerWidth;
        const want = clamp(-reel.getBoundingClientRect().top, 0, max);
        shown = shown === null || still ? want : shown + (want - shown) * 0.14;
        if (Math.abs(want - shown) > 0.4) queue();
        else shown = want;
        track.style.transform = `translate3d(${-shown}px,0,0)`;
      }
      el.querySelectorAll('[data-panel]').forEach((panel) => {
        const r = panel.getBoundingClientRect();
        const inReel = wide && track.contains(panel);
        const p = inReel
          ? (window.innerWidth - r.left) / (window.innerWidth + r.width)
          : (window.innerHeight - r.top) / (window.innerHeight + r.height);
        const v = clamp(p);
        panel.style.setProperty('--p', v.toFixed(4));
        const walker = panel.querySelector('[data-walker]');
        if (walker) {
          const path = panel.querySelector('[data-walk]');
          const t = clamp((v - 0.22) / 0.5);
          const pt = path.getPointAtLength(path.getTotalLength() * t);
          walker.setAttribute('transform', `translate(${pt.x} ${pt.y}) scale(${0.55 + t * 0.9})`);
        }
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    // Tabbing to a link that is off to the side brings its panel into view.
    const onFocus = (e) => {
      if (!wide || !track.contains(e.target)) return;
      track.parentElement.scrollLeft = 0;
      const r = e.target.getBoundingClientRect();
      if (r.left < 0 || r.right > window.innerWidth) {
        window.scrollBy({ top: r.left - window.innerWidth * 0.35 });
      }
    };

    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    el.addEventListener('focusin', onFocus);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', measure);
      el.removeEventListener('focusin', onFocus);
    };
  }, []);

  return root;
}

// The joystick: it follows the pointer, can be dragged, and drifts by itself until then.
// Its tilt sets --jx and --jy, which stretch and fatten the headline.
export function useJoystick() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const still = calm();
    let raf = 0;
    let touched = 0;
    const want = { x: 0.35, y: -0.2 };
    const now = { x: 0.35, y: -0.2 };
    const set = () => {
      el.style.setProperty('--jx', now.x.toFixed(3));
      el.style.setProperty('--jy', now.y.toFixed(3));
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.right < 0) return;
      touched = performance.now();
      want.x = clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      want.y = clamp((e.clientY / window.innerHeight) * 2 - 1, -1, 1);
      if (still) {
        Object.assign(now, want);
        set();
      }
    };
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.right < 0) return;
      if (t - touched > 3500) {
        want.x = Math.sin(t / 900);
        want.y = Math.cos(t / 1300) * 0.8;
      }
      now.x += (want.x - now.x) * 0.09;
      now.y += (want.y - now.y) * 0.09;
      set();
    };
    set();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    if (!still) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
    };
  }, []);
  return ref;
}

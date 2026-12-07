import { useEffect, useRef, useState } from 'react';

export default function BokehBackground() {
  const canvasRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    // Deterministic PRNG matching Squarespace seed=44 feel
    let seed = 44;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const particles = [];
    // Soft large bokeh glows
    for (let i = 0; i < 24; i++) {
      particles.push({
        x: rand(),
        y: rand(),
        r: 45 + rand() * 145,
        vx: (rand() - 0.5) * 0.00018,
        vy: -0.00008 - rand() * 0.00018,
        alpha: 0.06 + rand() * 0.14,
        kind: 'glow',
      });
    }
    // Crisp soft bokeh sparkles
    for (let i = 0; i < 160; i++) {
      particles.push({
        x: rand(),
        y: rand(),
        r: 2 + rand() * 9,
        vx: (rand() - 0.5) * 0.00025,
        vy: -0.00012 - rand() * 0.00028,
        alpha: 0.12 + rand() * 0.32,
        kind: 'sparkle',
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Warm amber-gold base gradient matching live join_desktop.png
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, '#F5BD52');
      bgGrad.addColorStop(0.5, '#F8C761');
      bgGrad.addColorStop(1, '#F3B848');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle warm highlight bloom near upper-center right
      const bloom = ctx.createRadialGradient(w * 0.72, h * 0.12, 10, w * 0.72, h * 0.12, w * 0.45);
      bloom.addColorStop(0, 'rgba(255, 240, 175, 0.35)');
      bloom.addColorStop(1, 'rgba(248, 199, 97, 0)');
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        if (!pausedRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.15) {
            p.y = 1.15;
            p.x = (p.x + 0.37) % 1;
          }
          if (p.x < -0.15) p.x = 1.15;
          if (p.x > 1.15) p.x = -0.15;
        }

        const px = p.x * w;
        const py = p.y * h;

        if (p.kind === 'glow') {
          const g = ctx.createRadialGradient(px, py, 0, px, py, p.r);
          g.addColorStop(0, `rgba(255, 245, 200, ${p.alpha})`);
          g.addColorStop(0.6, `rgba(255, 232, 160, ${p.alpha * 0.55})`);
          g.addColorStop(1, 'rgba(255, 232, 160, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255, 248, 220, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="bokeh-canvas" aria-hidden="true" />
      <button
        type="button"
        className="bokeh-toggle-btn"
        aria-label={paused ? 'Play background animation' : 'Pause background animation'}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <polygon points="3,1 11,6 3,11" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <rect x="2.5" y="2" width="2.5" height="8" />
            <rect x="7" y="2" width="2.5" height="8" />
          </svg>
        )}
      </button>
    </>
  );
}

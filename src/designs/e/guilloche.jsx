import { useEffect, useRef } from 'react';

// Guilloche: the interlaced line patterns printed on banknotes and share certificates.
// Each rosette is drawn once; CSS turns it, so two layers shimmer against each other for free.
export function Rosette({ petals = 12, lines = 34, inner = 0.18, amp = 0.16, twist = 0.9, colour, width = 1, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const draw = () => {
      const size = canvas.clientWidth;
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(size * dpr);
      const ctx = canvas.getContext('2d');
      const R = canvas.width / 2;
      ctx.translate(R, R);
      ctx.strokeStyle = colour;
      ctx.lineWidth = width * dpr;
      for (let k = 0; k < lines; k++) {
        const t = k / (lines - 1);
        const base = inner + (0.98 - amp - inner) * t;
        ctx.beginPath();
        for (let i = 0; i <= 900; i++) {
          const a = (i / 900) * Math.PI * 2;
          const r =
            R * (base + amp * (0.35 + 0.65 * t) * Math.sin(petals * a + t * Math.PI * 2 * twist) * Math.cos((petals / 2) * a));
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [petals, lines, inner, amp, twist, colour, width]);
  return <canvas ref={ref} className={`rosette ${className}`} aria-hidden="true" />;
}

// A lace border tile that repeats without a seam.
export function lace(colour, h = 34, period = 136) {
  const wave = (phase, amp, k) =>
    Array.from({ length: 69 }, (_, i) => {
      const x = (i / 68) * period;
      const y = h / 2 + amp * Math.sin((x / period) * Math.PI * 2 * k + phase);
      return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join('');
  const d = Array.from({ length: 8 }, (_, i) => wave((i / 8) * Math.PI * 2, h * 0.44, 2) + wave((i / 8) * Math.PI * 2, h * 0.2, 4)).join('');
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${period}' height='${h}'><path d='${d}' fill='none' stroke='${colour}' stroke-width='.8'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

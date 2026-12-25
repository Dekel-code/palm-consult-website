// Cut-paper drawings. All of them are decoration, so they are hidden from screen readers.
import { useEffect, useState } from 'react';

const Svg = ({ box, className, children }) => (
  <svg viewBox={box} className={`art ${className || ''}`} aria-hidden="true">
    {children}
  </svg>
);

// A seaweed-like leaf: one stem and rounded fingers on both sides.
export function Weed({ n = 6, len = 60, gap = 34, w = 24, fill, transform, style, className }) {
  const h = n * gap;
  const fingers = Array.from({ length: n }, (_, i) => {
    const y = -i * gap - 18;
    const l = len * Math.sin(Math.PI * (0.25 + (0.62 * i) / n));
    return `M0 ${y}Q${l * 0.6} ${y - 4} ${l} ${y - gap * 0.8}M0 ${y}Q${-l * 0.6} ${y - 4} ${-l} ${y - gap * 0.8}`;
  }).join('');
  return (
    <g transform={transform}>
      <path d={`M0 0V${-h - 10}${fingers}`} style={style} className={className} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
export const WeedArt = ({ className, ...p }) => (
  <Svg box="-90 -260 180 280" className={className}>
    <Weed {...p} />
  </Svg>
);

export const Joystick = () => (
  <Svg box="0 0 600 640" className="joystick">
    <ellipse cx="300" cy="560" rx="270" ry="62" fill="#14110f" opacity=".22" />
    <path d="M70 430h460l44 110q6 40-40 40H66q-46 0-40-40z" fill="#ff4b2b" />
    <path d="M70 430h460l14 34H56z" fill="#ff7a5c" />
    <circle cx="470" cy="520" r="27" fill="#ffd60a" />
    <circle cx="398" cy="520" r="27" fill="#ff9fd0" />
    <ellipse cx="300" cy="430" rx="118" ry="40" fill="#14110f" />
    <g className="stick">
      <path d="M277 430 284 190h32l7 240z" fill="#fff8ec" />
      <path d="M300 190h16l7 240h-23z" fill="#e3d8c4" />
      <circle cx="300" cy="150" r="104" fill="#ffd60a" />
      <path d="M300 254a104 104 0 0 0 84-165 104 104 0 0 1-154 134 104 104 0 0 0 70 31z" fill="#ff9d00" />
      <path d="M232 128q12-42 52-52" fill="none" stroke="#fff8ec" strokeWidth="18" strokeLinecap="round" />
    </g>
    <path d="M182 430a118 40 0 0 0 236 0 118 26 0 0 1-236 0z" fill="#c92f14" />
  </Svg>
);

const LEAVES = [
  [300, 520, -62, '#00a35c', 0.2, 1.25], [300, 520, 60, '#2337ff', 0.24, 1.3],
  [300, 430, -40, '#ff4b2b', 0.29, 1.15], [300, 430, 42, '#00a35c', 0.33, 1.2],
  [300, 330, -22, '#14110f', 0.37, 1.05], [300, 330, 24, '#ffd60a', 0.41, 1.1], [300, 290, 0, '#00a35c', 0.45, 1.05],
];
export const Plant = () => (
  <Svg box="-40 0 680 860" className="plant">
    <path d="M300 660V280" stroke="#14110f" strokeWidth="16" strokeLinecap="round" />
    {LEAVES.map(([x, y, a, fill, d, s]) => (
      <g key={d} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
        <Weed n={6} fill={fill} w={25} len={66} className="pop" style={{ '--d': d }} />
      </g>
    ))}
    <path d="M150 640h300l-38 200q-4 16-22 16H210q-18 0-22-16z" fill="#ff4b2b" />
    <path d="M130 610h340v66H130z" fill="#c92f14" />
    <circle cx="258" cy="745" r="11" fill="#14110f" />
    <circle cx="342" cy="745" r="11" fill="#14110f" />
    <path d="M266 778q34 34 68 0" fill="none" stroke="#14110f" strokeWidth="11" strokeLinecap="round" />
  </Svg>
);

function Hand({ skin, shade, sleeve, cuff, side }) {
  const ys = [0, 92, 184, 276];
  return (
    <g className={`hand hand--${side}`}>
      <g transform={side === 'l' ? '' : 'translate(1400 46) scale(-1 1)'}>
        <path d={side === 'l' ? 'M-60 60H230v300H-60l-34-37 34-38-34-37 34-38-34-37 34-38-34-37z' : 'M-900 60H230v300H-900z'} fill={sleeve} />
        <path d="M190 34h86v352h-86z" fill={cuff} />
        <path d="M276 60h110q70-14 104 0v300q-60 24-120 6h-94z" fill={skin} />
        {ys.map((y, i) => (
          <path key={y} d={`M440 ${y + 62}H${[800, 850, 836, 760][i]}`} stroke={skin} strokeWidth="66" strokeLinecap="round" />
        ))}
        {ys.slice(0, 3).map((y) => (
          <path key={y} d={`M470 ${y + 108}h50`} stroke={shade} strokeWidth="8" strokeLinecap="round" />
        ))}
        <path d="M352 78Q400 -60 520 -74" fill="none" stroke={skin} strokeWidth="72" strokeLinecap="round" />
      </g>
    </g>
  );
}
export const Hands = () => (
  <Svg box="0 -130 1400 600" className="hands">
    <Hand side="l" skin="#8f4a2a" shade="#6f351b" sleeve="#2337ff" cuff="#fff8ec" />
    <Hand side="r" skin="#ffb79c" shade="#ec9576" sleeve="#ff4b2b" cuff="#14110f" />
  </Svg>
);

const STEP = ['#ff9fd0', '#2337ff', '#ffd60a', '#00a35c', '#fff8ec', '#ff9fd0', '#2337ff'];
const stairs = STEP.map((_, i) => ({ x: i * 200, y: 860 - i * 112 }));
export const Stairs = () => (
  <Svg box="0 0 1400 1000" className="stairs">
    {stairs.map((s, i) => (
      <path key={s.x} d={`M${s.x} ${s.y}h204v${1040 - s.y}h-204z`} fill={STEP[i]} />
    ))}
    <path
      data-walk=""
      d={`M100 ${stairs[0].y}${stairs.slice(1).map((s) => `Q${s.x + 10} ${s.y - 150} ${s.x + 100} ${s.y}`).join('')}`}
      fill="none"
    />
    <g data-walker="" transform="translate(1300 188) scale(1.4)">
      <circle cy="-62" r="62" fill="#14110f" />
      <circle cx="16" cy="-76" r="8" fill="#fff8ec" />
      <circle cx="42" cy="-76" r="8" fill="#fff8ec" />
      <path d="M12 -50q18 18 36 0" fill="none" stroke="#fff8ec" strokeWidth="7" strokeLinecap="round" />
    </g>
  </Svg>
);

export const Play = () => (
  <Svg box="0 0 600 600" className="play">
    <path d="M60 110h400v290H60z" fill="#2337ff" transform="rotate(-9 260 255)" />
    <path d="M110 130h420v300H110z" fill="#ff9fd0" transform="rotate(5 320 280)" />
    <path d="M80 160h440v310H80z" fill="#14110f" />
    <g className="beat">
      <path d="M236 224v184l168-92z" fill="#ffd60a" stroke="#ffd60a" strokeWidth="30" strokeLinejoin="round" />
    </g>
    <path d="M170 470h260l40 70H130z" fill="#ff4b2b" />
  </Svg>
);

export function Clock() {
  const [t, setT] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const m = t.getMinutes() + t.getSeconds() / 60;
  const h = (t.getHours() % 12) + m / 60;
  return (
    <Svg box="0 0 600 600" className="clock">
      <path d="M74 320a226 226 0 0 1 452 0" fill="none" stroke="#14110f" strokeWidth="40" />
      <circle cx="300" cy="320" r="206" fill="#fff8ec" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M300 134v26" stroke="#14110f" strokeWidth={i % 3 ? 9 : 18} strokeLinecap="round" transform={`rotate(${i * 30} 300 320)`} />
      ))}
      <path d="M300 320V206" stroke="#14110f" strokeWidth="26" strokeLinecap="round" transform={`rotate(${h * 30} 300 320)`} />
      <path d="M300 320V174" stroke="#ff4b2b" strokeWidth="16" strokeLinecap="round" transform={`rotate(${m * 6} 300 320)`} />
      <circle cx="300" cy="320" r="20" fill="#14110f" />
      <path d="M232 408q68 58 136 0" fill="none" stroke="#14110f" strokeWidth="16" strokeLinecap="round" />
      <rect x="24" y="258" width="92" height="156" rx="44" fill="#ff4b2b" />
      <rect x="484" y="258" width="92" height="156" rx="44" fill="#ff4b2b" />
      <path d="M530 410q-6 128-150 136" fill="none" stroke="#14110f" strokeWidth="18" />
      <circle cx="372" cy="546" r="26" fill="#ffd60a" />
    </Svg>
  );
}

export const Bulb = () => (
  <Svg box="0 0 600 600">
    <g stroke="#ff4b2b" strokeWidth="26" strokeLinecap="round" className="spin-slow">
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M300 10v46" transform={`rotate(${i * 36} 300 250)`} />
      ))}
    </g>
    <path d="M300 78a172 172 0 0 0-96 314q22 18 24 52h144q2-34 24-52A172 172 0 0 0 300 78z" fill="#fff8ec" />
    <Weed n={5} gap={34} len={60} w={24} fill="#00a35c" transform="translate(300 420)" />
    <path d="M226 444h148v34H226zM236 490h128v30H236z" fill="#14110f" />
    <path d="M262 532h76q-8 34-38 34t-38-34z" fill="#14110f" />
  </Svg>
);

export const Cool = () => (
  <Svg box="0 0 600 600">
    <g className="spin-slow" fill="#ff4b2b">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M262 118 300 10l38 108z" transform={`rotate(${i * 30} 300 300)`} />
      ))}
    </g>
    <circle cx="300" cy="300" r="190" fill="#ffd60a" />
    <path d="M126 240h348v34q0 76-76 76h-14q-60 0-70-58h-28q-10 58-70 58h-14q-76 0-76-76z" fill="#14110f" />
    <path d="M168 262l42 58M206 262l30 42M356 262l42 58M394 262l30 42" stroke="#fff8ec" strokeWidth="11" strokeLinecap="round" />
    <path d="M220 394q84 66 164-14" fill="none" stroke="#14110f" strokeWidth="18" strokeLinecap="round" />
  </Svg>
);

export const Balloon = () => (
  <Svg box="0 0 600 600">
    <path d="M-20 620 150 330l110 150 130-220 230 360z" fill="#14110f" />
    <path d="m390 260 46 72-44 26-40-18z" fill="#fff8ec" />
    <path d="m150 330 34 48-34 20-30-16z" fill="#fff8ec" />
    <g className="float">
      <path d="M210 20a140 140 0 0 1 140 140q0 78-104 160h-72Q70 238 70 160A140 140 0 0 1 210 20z" fill="#ff4b2b" />
      <path d="M210 20q58 40 58 140 0 78-40 160h-36q-40-82-40-160 0-100 58-140z" fill="#ffd60a" />
      <path d="M176 320l10 50h48l10-50" fill="none" stroke="#14110f" strokeWidth="7" />
      <path d="M174 368h72v36q0 18-18 18h-36q-18 0-18-18z" fill="#2337ff" />
    </g>
  </Svg>
);

export const Query = () => (
  <Svg box="0 0 400 600" className="query">
    <path d="M90 190Q90 70 200 70t110 110q0 70-62 104-48 28-48 96" fill="none" stroke="#2337ff" strokeWidth="92" strokeLinecap="round" />
    <circle cx="200" cy="510" r="56" fill="#ff4b2b" />
  </Svg>
);

/* Five little signs for the Education rows */
export const SIGNS = [
  <Svg key="kpi" box="0 0 100 100"><path d="M8 72a42 42 0 0 1 84 0z" fill="#fff8ec" /><path className="needle" d="M50 72 50 38" stroke="#14110f" strokeWidth="8" strokeLinecap="round" /><circle cx="50" cy="72" r="9" fill="#14110f" /></Svg>,
  <Svg key="flow" box="0 0 100 100"><path d="M20 24h44q18 0 18 18t-18 16H36q-18 0-18 16" fill="none" stroke="#14110f" strokeWidth="8" /><circle cx="18" cy="24" r="14" fill="#ff4b2b" /><circle cx="82" cy="42" r="14" fill="#2337ff" /><circle cx="18" cy="78" r="14" fill="#fff8ec" /></Svg>,
  <Svg key="report" box="0 0 100 100"><path d="M18 6h64v88H18z" fill="#fff8ec" /><path d="M32 78V56M50 78V38M68 78V24" stroke="#ff4b2b" strokeWidth="12" /></Svg>,
  <Svg key="academy" box="0 0 100 100"><path d="M50 12 96 36 50 60 4 36z" fill="#14110f" /><path d="M24 50v24q26 20 52 0V50L50 64z" fill="#2337ff" /><path d="M88 40v34" stroke="#ff4b2b" strokeWidth="7" strokeLinecap="round" /></Svg>,
  <Svg key="manual" box="0 0 100 100"><path d="M50 24Q30 10 6 18v62q24-8 44 6z" fill="#ffd60a" /><path d="M50 24Q70 10 94 18v62q-24-8-44 6z" fill="#fff8ec" /><path d="M18 36q12-2 20 4M18 52q12-2 20 4M82 36q-12-2-20 4M82 52q-12-2-20 4" stroke="#14110f" strokeWidth="5" fill="none" /></Svg>,
];

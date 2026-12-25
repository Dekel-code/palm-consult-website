import { PALM } from '../../components/PalmLogo';

export const N = 64;
const COUNT = N * N;

/* ---------- pictures: draw(ctx, t) in a 64 x 64 box; grey level sets the height ---------- */
const grey = (v) => `rgb(${v},${v},${v})`;
const bars = (hs, w, gap, x0) => (c) =>
  hs.forEach((h, i) => {
    c.fillStyle = grey(h);
    c.fillRect(x0 + i * (w + gap), 32 - w / 2, w, w);
  });

const PICTURES = {
  waves: null,
  palm(c) {
    const s = 58 / 600;
    c.setTransform(s, 0, 0, s, 32 - 953 * s, 3 - 157 * s);
    c.fillStyle = grey(165);
    c.fill(new Path2D(PALM), 'evenodd');
  },
  // Two halves that lock into one block
  join(c) {
    c.fillStyle = grey(235);
    c.fillRect(8, 14, 20, 36);
    c.fillRect(28, 14, 8, 9);
    c.fillRect(28, 32, 8, 9);
    c.fillStyle = grey(118);
    c.fillRect(37, 14, 19, 36);
    c.fillRect(29, 24, 8, 7);
    c.fillRect(29, 42, 8, 8);
  },
  // Steps that climb around to a summit
  summit(c) {
    for (let i = 0; i < 8; i++) {
      c.fillStyle = grey(36 + i * 31);
      c.fillRect(4 + i * 3.5, 4 + i * 3.5, 56 - i * 7, 56 - i * 7);
    }
  },
  // Even terraces up to a square top
  peak(c) {
    for (let i = 0; i < 7; i++) {
      c.fillStyle = grey(40 + i * 35);
      c.fillRect(4 + i * 4, 4 + i * 4, 56 - i * 8, 56 - i * 8);
    }
  },
  // A plan with a route to its goal
  plan(c) {
    c.strokeStyle = grey(96);
    c.lineWidth = 2;
    c.beginPath();
    [[4, 4, 60, 4], [60, 4, 60, 60], [60, 60, 14, 60], [4, 60, 4, 4], [14, 60, 14, 24], [14, 14, 36, 14], [24, 24, 24, 50], [24, 50, 40, 50], [34, 14, 34, 40], [44, 4, 44, 30], [44, 40, 60, 40], [50, 50, 50, 60]].forEach(([a, b, d, e]) => {
      c.moveTo(a, b);
      c.lineTo(d, e);
    });
    c.stroke();
    c.fillStyle = grey(255);
    c.fillRect(49, 11, 7, 7);
  },
  five: bars([60, 104, 148, 196, 250], 8, 4, 4),
  three: bars([130, 190, 250], 14, 7, 4),
  keyhole(c) {
    c.fillStyle = grey(190);
    c.fillRect(11, 8, 42, 48);
    c.globalCompositeOperation = 'destination-out';
    c.beginPath();
    c.arc(32, 26, 8, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(29, 28);
    c.lineTo(35, 28);
    c.lineTo(39, 47);
    c.lineTo(25, 47);
    c.fill();
    c.globalCompositeOperation = 'source-over';
  },
  play(c) {
    c.strokeStyle = grey(110);
    c.lineWidth = 4;
    c.strokeRect(6, 12, 52, 40);
    c.fillStyle = grey(235);
    c.beginPath();
    c.moveTo(25, 21);
    c.lineTo(43, 32);
    c.lineTo(25, 43);
    c.fill();
  },
  clock(c) {
    const now = new Date();
    const m = now.getMinutes() / 60;
    const h = ((now.getHours() % 12) + m) / 12;
    c.strokeStyle = grey(150);
    c.lineWidth = 4.5;
    c.beginPath();
    c.arc(32, 32, 24, 0, 7);
    c.stroke();
    c.strokeStyle = grey(245);
    c.lineCap = 'round';
    [[h, 13, 4.4], [m, 19, 3]].forEach(([t, l, w]) => {
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(32, 32);
      c.lineTo(32 + Math.sin(t * 6.2832) * l, 32 - Math.cos(t * 6.2832) * l);
      c.stroke();
    });
  },
  envelope(c) {
    c.fillStyle = grey(84);
    c.fillRect(5, 13, 54, 38);
    c.strokeStyle = grey(230);
    c.lineWidth = 3;
    c.strokeRect(5, 13, 54, 38);
    c.beginPath();
    c.moveTo(5, 13);
    c.lineTo(32, 36);
    c.lineTo(59, 13);
    c.stroke();
  },
  one: bars([70], 20, 0, 22),
  two: bars([140], 20, 0, 22),
  four: bars([240], 20, 0, 22),
  // The clock face at ten past ten, for a still picture
  dial(c) {
    c.strokeStyle = grey(110);
    c.lineWidth = 4.5;
    c.beginPath();
    c.arc(32, 32, 25, 0, 7);
    c.stroke();
    c.strokeStyle = grey(200);
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(21, 24);
    c.lineTo(32, 33);
    c.lineTo(47, 21);
    c.stroke();
  },
  // The play button with a larger triangle, for a still picture
  video(c) {
    c.strokeStyle = grey(110);
    c.lineWidth = 4;
    c.strokeRect(5, 9, 54, 46);
    c.fillStyle = grey(235);
    c.beginPath();
    c.moveTo(20, 17);
    c.lineTo(48, 32);
    c.lineTo(20, 47);
    c.fill();
  },
  // A path that climbs in stages to its goal
  route(c) {
    [[6, 50, 26, 8, 60], [24, 36, 8, 22, 100], [24, 36, 26, 8, 100], [42, 20, 8, 24, 150], [42, 12, 8, 8, 150]].forEach(([x, y, w, h, v]) => {
      c.fillStyle = grey(v);
      c.fillRect(x, y, w, h);
    });
    c.fillStyle = grey(250);
    c.fillRect(39, 4, 14, 14);
  },
  // A staircase
  steps(c) {
    [60, 120, 185, 250].forEach((v, i) => {
      c.fillStyle = grey(v);
      c.fillRect(6 + i * 13, 12, 13, 40);
    });
  },
  // Rings around a centre
  target(c) {
    [[25, 5, 90], [16, 5, 150]].forEach(([r, w, v]) => {
      c.strokeStyle = grey(v);
      c.lineWidth = w;
      c.beginPath();
      c.arc(32, 32, r, 0, 7);
      c.stroke();
    });
    c.fillStyle = grey(250);
    c.beginPath();
    c.arc(32, 32, 7.5, 0, 7);
    c.fill();
  },
  // Four stations joined in a loop
  flow(c) {
    c.fillStyle = grey(56);
    [[24, 13, 16, 6], [45, 24, 6, 16], [24, 45, 16, 6], [13, 24, 6, 16]].forEach((r) => c.fillRect(...r));
    [[8, 8, 105], [40, 8, 150], [40, 40, 195], [8, 40, 250]].forEach(([x, y, v]) => {
      c.fillStyle = grey(v);
      c.fillRect(x, y, 16, 16);
    });
  },
  // A page with a few lines and a small chart
  report(c) {
    c.fillStyle = grey(78);
    c.fillRect(11, 3, 42, 58);
    c.fillStyle = grey(165);
    c.fillRect(17, 9, 18, 5);
    c.fillStyle = grey(125);
    c.fillRect(17, 19, 30, 3);
    c.fillRect(17, 25, 30, 3);
    [[17, 45, 10, 140], [28, 40, 15, 190], [39, 34, 21, 250]].forEach(([x, y, h, v]) => {
      c.fillStyle = grey(v);
      c.fillRect(x, y, 8, h);
    });
  },
  // A house of learning
  academy(c) {
    c.fillStyle = grey(250);
    c.beginPath();
    c.moveTo(32, 5);
    c.lineTo(61, 21);
    c.lineTo(3, 21);
    c.fill();
    c.fillStyle = grey(120);
    c.fillRect(5, 23, 54, 4);
    c.fillStyle = grey(175);
    [8, 21, 35, 48].forEach((x) => c.fillRect(x, 29, 8, 20));
    c.fillStyle = grey(120);
    c.fillRect(5, 51, 54, 4);
    c.fillRect(2, 56, 60, 4);
  },
  // An open book with a marker
  manual(c) {
    c.fillStyle = grey(92);
    c.fillRect(4, 10, 27, 44);
    c.fillRect(33, 10, 27, 44);
    c.fillStyle = grey(165);
    [17, 24, 31, 38, 45].forEach((y, i) => c.fillRect(9, y, i % 2 ? 13 : 17, 3));
    [31, 38, 45].forEach((y, i) => c.fillRect(38, y, i % 2 ? 17 : 13, 3));
    c.fillStyle = grey(250);
    c.fillRect(46, 6, 8, 20);
  },
  question(c) {
    c.strokeStyle = grey(205);
    c.lineWidth = 8;
    c.beginPath();
    c.arc(32, 20, 12, Math.PI, Math.PI * 2.35);
    c.quadraticCurveTo(32, 33, 32, 42);
    c.stroke();
    c.fillStyle = grey(245);
    c.beginPath();
    c.arc(32, 54, 5, 0, 7);
    c.fill();
  },
};

const cache = {};
export function heights(name) {
  if (name !== 'clock' && cache[name]) return cache[name];
  const out = new Float32Array(COUNT);
  const draw = PICTURES[name];
  if (draw) {
    const cv = document.createElement('canvas');
    cv.width = cv.height = N;
    const c = cv.getContext('2d', { willReadFrequently: true });
    draw(c);
    const px = c.getImageData(0, 0, N, N).data;
    for (let i = 0; i < COUNT; i++) out[i] = ((px[i * 4] / 255) * px[i * 4 + 3]) / 255;
  }
  return (cache[name] = out);
}

// The block pictures: square boards of columns that rise to build a picture.
// The columns at the top of the home page are a film, see scripts/film/.
import * as THREE from 'three';
import { N, heights } from './pictures';

const COUNT = N * N;
const SIZE = 0.25; // width of a block
const C = (h) => new THREE.Color(h);

// low: the empty board. mid to top: raised blocks, by height. key: the block that matters most.
const TONES = {
  night: { low: C('#1b2740'), mid: C('#2f6bff'), top: C('#9ad6ff'), key: C('#3fd584') },
  day: { low: C('#d9e3f0'), mid: C('#2f6bff'), top: C('#8cc4ff'), key: C('#22b871'), fine: true },
  blue: { low: C('#3a70f8'), mid: C('#12307e'), top: C('#12307e'), key: C('#ffffff') },
};

const ROW = [64, 22];
const TILE = [40, 40];
// lift: height of the tallest block. key: blocks at least this tall take the key colour.
// size: columns and rows of the board, where it is smaller than the full 64 x 64.
export const PICTURES = {
  palm: { lift: 1.5, key: 0.05 },
  join: { lift: 2.6, key: 0.8, tone: 'blue' },
  peak: { lift: 4.8, key: 0.95 },
  plan: { lift: 2.4, key: 0.9 },
  five: { lift: 4.6, key: 0.95, zoom: 1.28, size: ROW },
  one: { lift: 4, key: 2, zoom: 1.4, size: TILE },
  two: { lift: 4, key: 2, zoom: 1.4, size: TILE },
  four: { lift: 4, key: 0.9, zoom: 1.4, size: TILE },
  keyhole: { lift: 1.6, key: 2 },
  video: { lift: 1.3, key: 0.8 },
  dial: { lift: 1.8, key: 0.6 },
  question: { lift: 1.8, key: 0.1, tone: 'blue' },
  route: { lift: 4, key: 0.95 },
  steps: { lift: 5, key: 0.95 },
  envelope: { lift: 1.2, key: 0.7 },
  target: { lift: 2.6, key: 0.9 },
  flow: { lift: 3, key: 0.9 },
  report: { lift: 1.9, key: 0.9 },
  academy: { lift: 1.9, key: 0.9 },
  manual: { lift: 1.6, key: 0.9 },
};

/* ---------- surfaces ---------- */

// Joints are drawn on the blocks, so there are no gaps to look through and the lines stay smooth far away.
function texture(paint) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  paint(cv.getContext('2d'));
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

let shared;
// All boards share one renderer, which hands its canvas over after each drawing.
function studio() {
  if (shared) return shared;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#e6eeff', '#1a2436', 2.1));
  const sun = new THREE.DirectionalLight('#ffffff', 2.3);
  sun.position.set(-8, 12, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 });
  sun.shadow.normalBias = 0.05;
  scene.add(sun);

  const top = (joint) =>
    texture((c) => {
      c.fillStyle = joint;
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = '#fff';
      c.fillRect(3, 3, 58, 58);
    });
  const side = texture((c) => {
    const g = c.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, '#fff');
    g.addColorStop(1, '#8a8a8a');
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = 'rgb(0 0 0 / 0.28)';
    c.fillRect(0, 0, 2.5, 64);
    c.fillRect(61.5, 0, 2.5, 64);
  });
  const wall = new THREE.MeshLambertMaterial({ map: side });
  const roof = new THREE.MeshLambertMaterial({ map: top('#8d8d8d') });
  const mesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(SIZE, 1, SIZE).translate(0, 0.5, 0),
    [wall, wall, roof, roof, wall, wall],
    COUNT
  );
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.setColorAt(0, TONES.night.low);
  scene.add(mesh);

  const m = mesh.instanceMatrix.array;
  const colours = mesh.instanceColor.array;
  for (let i = 0; i < COUNT; i++) {
    m[i * 16] = m[i * 16 + 10] = m[i * 16 + 15] = 1;
    m[i * 16 + 12] = ((i % N) - (N - 1) / 2) * SIZE;
    m[i * 16 + 14] = (Math.floor(i / N) - (N - 1) / 2) * SIZE;
  }
  const c = new THREE.Color();
  // tint 0 to 1 runs from the empty board to the tallest block; shade darkens corners.
  const put = (i, y, tint, tone, key, shade) => {
    m[i * 16 + 5] = 0.12 + y;
    if (tint < 0.5) c.lerpColors(tone.low, tone.mid, tint * 2);
    else c.lerpColors(tone.mid, tone.top, tint * 2 - 1);
    if (key) c.lerp(tone.key, key);
    c.multiplyScalar(shade).toArray(colours, i * 3);
  };
  const render = (camera) => {
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  };
  const camera = new THREE.OrthographicCamera();
  // The graphics card gets ready in the background. Without this the whole page would pause for it.
  const ready = renderer.compileAsync(scene, camera);
  shared = { renderer, m, put, render, roof, joints: [roof.map, top('#c9c9c9')], camera, ready, size: '' };
  return shared;
}

/* ---------- boards ---------- */

const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (t) => Math.min(1, Math.max(0, t));

// Blocks beside a taller neighbour sit in its shade.
function shading(y) {
  const out = new Float32Array(COUNT).fill(1);
  for (let r = 0; r < N; r++) {
    for (let q = 0; q < N; q++) {
      const i = r * N + q;
      let sum = 0;
      for (let dr = -3; dr <= 3; dr++) {
        for (let dq = -3; dq <= 3; dq++) {
          const a = r + dr;
          const b = q + dq;
          if ((!dr && !dq) || a < 0 || b < 0 || a >= N || b >= N) continue;
          sum += Math.min(1.5, Math.max(0, y[a * N + b] - y[i])) / (dr * dr + dq * dq);
        }
      }
      out[i] = 1 - Math.min(0.42, sum * 0.075);
    }
  }
  return out;
}

// The drawings have soft edges, which would leave crumbs around every shape. Each soft cell joins the
// taller or the lower of its neighbours, whichever is closer.
function crisp(h) {
  const cells = {};
  for (const v of h) cells[v] = (cells[v] || 0) + 1;
  const solid = (v) => cells[v] > 30;
  return h.map((v, i) => {
    if (solid(v)) return v;
    let low = 1;
    let high = 0;
    for (let r = Math.floor(i / N) - 1; r <= Math.floor(i / N) + 1; r++) {
      for (let q = (i % N) - 1; q <= (i % N) + 1; q++) {
        if (r < 0 || q < 0 || r >= N || q >= N || !solid(h[r * N + q])) continue;
        low = Math.min(low, h[r * N + q]);
        high = Math.max(high, h[r * N + q]);
      }
    }
    if (low > high) return v;
    return v > (low + high) / 2 ? high : low;
  });
}

// Turns a height map (0 to 1) into what a board needs to show it.
function state(h, { lift, key, zoom = 1, size = [N, N] }) {
  const y = new Float32Array(COUNT);
  const tint = new Float32Array(COUNT);
  const accent = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    y[i] = h[i] * lift;
    tint[i] = h[i] > 0.02 ? 0.4 + h[i] * 0.42 : 0;
    accent[i] = h[i] >= key ? 1 : 0;
  }
  return { y, tint, accent, shade: shading(y), look: lift * 0.25, zoom, size };
}

const FLAT = (like) => ({
  y: new Float32Array(COUNT),
  tint: new Float32Array(COUNT),
  accent: new Float32Array(COUNT),
  shade: new Float32Array(COUNT).fill(1),
  look: like.look,
  zoom: like.zoom,
  size: like.size,
});

const states = {};
const picture = (name) => (states[name] ||= state(crisp(heights(name)), PICTURES[name]));

const mix = (a, b, t) => a + (b - a) * t;
// How far block i has come. The change sweeps across the board from the near corner.
const arrived = (i, progress) => {
  const order = ((i % N) + (N - 1 - Math.floor(i / N))) / (2 * N - 2);
  return smooth(clamp(progress * 1.7 - order * 0.7));
};

// Draws a board on its way from one state to another.
function draw(from, to, progress, tone, width, height) {
  const s = studio();
  const { renderer, camera } = s;
  const [cols, rows] = to.size;
  s.roof.map = s.joints[tone.fine ? 1 : 0];
  for (let i = 0; i < COUNT; i++) {
    const t = arrived(i, progress);
    const outside = Math.abs((i % N) - N / 2 + 0.5) > cols / 2 || Math.abs(Math.floor(i / N) - N / 2 + 0.5) > rows / 2;
    s.m[i * 16 + 13] = outside ? -90 : 0;
    s.put(
      i,
      mix(from.y[i], to.y[i], t),
      mix(from.tint[i], to.tint[i], t),
      tone,
      mix(from.accent[i], to.accent[i], t),
      mix(from.shade[i], to.shade[i], t)
    );
  }
  const e = smooth(progress);
  const half = 7.2 / mix(from.zoom, to.zoom, e);
  const look = mix(from.look, to.look, e);
  Object.assign(camera, { left: (-half * width) / height, right: (half * width) / height, top: half, bottom: -half, near: 0.1, far: 100 });
  camera.position.set(12, 17, 20);
  camera.lookAt(0, look, 0);
  camera.updateProjectionMatrix();
  if (s.size !== `${width}x${height}`) {
    renderer.setSize(width, height, false);
    s.size = `${width}x${height}`;
  }
  s.render(camera);
  return renderer.domElement;
}

// The finished picture at a given size. Not used on the site: it made the pictures in ./stills.
export function drawStill(name, width, height, tone = PICTURES[name].tone || 'night') {
  const s = picture(name);
  return draw(s, s, 1, TONES[tone], width, height);
}

const same = (a, b) => a.every((v, i) => v === b[i]);

// Five columns whose heights answer the self-check: 0 no answer, 1 not yet, 2 partly, 3 yes.
function levels(answers) {
  const h = new Float32Array(COUNT);
  answers.forEach((a, k) => {
    const v = [0.05, 0.24, 0.55, 1][a];
    for (let r = 28; r < 36; r++) for (let q = 0; q < 8; q++) h[r * N + 4 + k * 12 + q] = v;
  });
  return state(h, PICTURES.five);
}

// What a board can show: a picture by its name, or a list of answers from the self-check
const board = (what) => (Array.isArray(what) ? levels(what) : picture(what));

// A board on the page. It starts flat, builds once it is in view, and moves again only when its content
// changes. With still set, changes show at once. Throws where WebGL is missing.
export function createBoard(canvas, first, { tone, still = false } = {}) {
  const { ready } = studio();
  const colours = TONES[tone || PICTURES[first]?.tone || 'night'];
  const ctx = canvas.getContext('2d');
  let to = board(first);
  let from = FLAT(to);
  let progress = 0;
  let seen = false;
  let near = false;
  let gone = false;
  let raf = 0;
  let start = 0;
  let time = 1900;

  const paint = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const src = draw(from, to, progress, colours, width, height);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(src, 0, 0);
  };
  const step = (t) => {
    start ||= t;
    progress = still ? 1 : Math.min(1, (t - start) / time);
    paint();
    if (progress < 1) raf = requestAnimationFrame(step);
  };
  const play = () => {
    cancelAnimationFrame(raf);
    start = 0;
    raf = requestAnimationFrame(step);
  };
  // Draw the flat board shortly before it scrolls into view, and build once a third of it shows.
  const ahead = new IntersectionObserver(
    async ([e]) => {
      if (!e.isIntersecting) return;
      ahead.disconnect();
      await ready;
      if (gone) return;
      near = true;
      if (still) progress = 1;
      paint();
    },
    { rootMargin: '400px 0px' }
  );
  const inView = new IntersectionObserver(
    async ([e]) => {
      if (!e.isIntersecting) return;
      inView.disconnect();
      await ready;
      if (gone) return;
      seen = true;
      play();
    },
    { threshold: 0.3 }
  );
  const resized = new ResizeObserver(() => near && progress >= 1 && paint());
  ahead.observe(canvas);
  inView.observe(canvas);
  resized.observe(canvas);

  return {
    show(next) {
      const target = board(next);
      if (target === to || (target.look === to.look && same(target.y, to.y))) return;
      if (!seen) {
        to = target;
        from = FLAT(to);
        return;
      }
      // Continue from whatever is on the board now.
      const now = FLAT(to);
      for (let i = 0; i < COUNT; i++) {
        const t = arrived(i, progress);
        for (const k of ['y', 'tint', 'accent', 'shade']) now[k][i] = mix(from[k][i], to[k][i], t);
      }
      const e = smooth(progress);
      now.look = mix(from.look, to.look, e);
      now.zoom = mix(from.zoom, to.zoom, e);
      from = now;
      to = target;
      progress = 0;
      time = 900;
      play();
    },
    dispose() {
      gone = true;
      cancelAnimationFrame(raf);
      ahead.disconnect();
      inView.disconnect();
      resized.disconnect();
    },
  };
}
